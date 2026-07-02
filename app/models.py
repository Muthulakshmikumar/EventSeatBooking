from sqlalchemy import Column, Integer, String,Boolean,ForeignKey
from .database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String)
    email = Column(String, unique=True)
    password = Column(String)

class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String)

    description = Column(String)

    date = Column(String)

    location = Column(String)


class Seat(Base):

    __tablename__ = "seats"


    id = Column(
        Integer,
        primary_key=True,
        index=True
    )


    seat_number = Column(
        String
    )


    is_available = Column(
        Boolean,
        default=True
    )


    event_id = Column(
        Integer,
        ForeignKey("events.id")
    )



class Booking(Base):

    __tablename__ = "bookings"


    id = Column(
        Integer,
        primary_key=True,
        index=True
    )


    user_id = Column(
        Integer,
        ForeignKey("users.id")
    )


    event_id = Column(
        Integer,
        ForeignKey("events.id")
    )


    seat_id = Column(
        Integer,
        ForeignKey("seats.id")
    )


    status = Column(
        String,
        default="Confirmed"
    )