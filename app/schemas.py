from pydantic import BaseModel, EmailStr



class UserCreate(BaseModel):

    username: str

    email: EmailStr

    password: str




class UserResponse(BaseModel):

    id: int

    username: str

    email: EmailStr



    class Config:

        from_attributes = True





class EventCreate(BaseModel):

    title: str

    description: str

    date: str

    location: str





class EventResponse(BaseModel):

    id: int

    title: str

    description: str

    date: str

    location: str



    class Config:

        from_attributes = True





class SeatCreate(BaseModel):

    seat_number: str

    event_id: int





class SeatResponse(BaseModel):

    id: int

    seat_number: str

    is_available: bool

    event_id: int



    class Config:

        from_attributes = True





# UPDATED BOOKING SCHEMA

class BookingCreate(BaseModel):

    event_id: int

    seat_id: int





class BookingResponse(BaseModel):

    id: int

    user_id: int

    event_id: int

    seat_id: int

    status: str



    class Config:

        from_attributes = True





class Login(BaseModel):

    username: str

    password: str





class Token(BaseModel):

    access_token: str

    token_type: str