from fastapi import APIRouter, Depends,HTTPException

from sqlalchemy.orm import Session

from ..database import SessionLocal

from .. import models, schemas



router = APIRouter(
    prefix="/events",
    tags=["Events"]
)



def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()



@router.post("/")
def create_event(
    event: schemas.EventCreate,
    db: Session = Depends(get_db)
):

    new_event = models.Event(

        title = event.title,

        description = event.description,

        date = event.date,

        location = event.location

    )


    db.add(new_event)

    db.commit()

    db.refresh(new_event)


    return new_event



@router.get("/")
def get_events(
    db: Session = Depends(get_db)
):

    events = db.query(models.Event).all()

    return events
@router.get("/{id}")
def get_event(
    id: int,
    db: Session = Depends(get_db)
):

    event = db.query(models.Event).filter(
        models.Event.id == id
    ).first()


    if event is None:
        raise HTTPException(
            status_code=404,
            detail="Event not found"
        )


    return event