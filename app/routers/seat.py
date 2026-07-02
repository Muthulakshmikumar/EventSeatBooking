from fastapi import APIRouter, Depends,HTTPException

from sqlalchemy.orm import Session

from ..database import SessionLocal

from .. import models, schemas



router = APIRouter(

    prefix="/seats",

    tags=["Seats"]

)



def get_db():

    db = SessionLocal()

    try:

        yield db

    finally:

        db.close()



@router.post("/")
def create_seat(

    seat: schemas.SeatCreate,

    db: Session = Depends(get_db)

):


    new_seat = models.Seat(

        seat_number = seat.seat_number,

        event_id = seat.event_id

    )


    db.add(new_seat)

    db.commit()

    db.refresh(new_seat)


    return new_seat





@router.get("/")
def get_seats(

    db: Session = Depends(get_db)

):

    seats = db.query(models.Seat).all()

    return seats
@router.get("/event/{event_id}")
def get_seats_by_event(
    event_id: int,
    db: Session = Depends(get_db)
):

    seats = db.query(models.Seat).filter(
        models.Seat.event_id == event_id
    ).all()

    return seats
@router.get("/{id}")
def get_seat(
    id: int,
    db: Session = Depends(get_db)
):

    seat = db.query(models.Seat).filter(
        models.Seat.id == id
    ).first()


    if seat is None:
        raise HTTPException(
            status_code=404,
            detail="Seat not found"
        )


    return seat