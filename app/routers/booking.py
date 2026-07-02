from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import SessionLocal
from .. import models, schemas
from ..security import get_current_user



router = APIRouter(

    prefix="/bookings",

    tags=["Bookings"]

)





def get_db():

    db = SessionLocal()

    try:

        yield db

    finally:

        db.close()






@router.post("/")
def create_booking(

    booking: schemas.BookingCreate,

    db: Session = Depends(get_db),

    current_user = Depends(get_current_user)

):


    seat = db.query(models.Seat).filter(

        models.Seat.id == booking.seat_id

    ).first()



    if seat is None:

        raise HTTPException(

            status_code=404,

            detail="Seat not found"

        )





    if seat.is_available == False:

        raise HTTPException(

            status_code=400,

            detail="Seat already booked"

        )





    new_booking = models.Booking(


        user_id=current_user["id"],


        event_id=booking.event_id,


        seat_id=booking.seat_id,


        status="Confirmed"

    )





    seat.is_available = False



    db.add(new_booking)

    db.commit()

    db.refresh(new_booking)




    return new_booking










@router.get("/")
def get_bookings(

    db: Session = Depends(get_db),

    current_user = Depends(get_current_user)

):


    bookings = db.query(models.Booking).filter(


        models.Booking.user_id == current_user["id"]


    ).all()



    return bookings
