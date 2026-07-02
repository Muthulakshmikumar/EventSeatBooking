from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routers import user, event, seat, booking, auth_router

from . import models

from .database import engine


models.Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="Event Seat Booking System",
    description="API for managing users, events, seats, bookings and authentication",
    version="1.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
 

app.include_router(user.router)

app.include_router(event.router)

app.include_router(seat.router)

app.include_router(booking.router)

app.include_router(auth_router.router)



@app.get("/")
def home():

    return {
        "message": "Event Seat Booking System API is running"
    }