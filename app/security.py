from passlib.context import CryptContext
from jose import jwt, JWTError
from datetime import datetime, timedelta

from fastapi.security import OAuth2PasswordBearer
from fastapi import Depends, HTTPException



pwd_context = CryptContext(

    schemes=["bcrypt"],

    deprecated="auto"

)



SECRET_KEY = "secretkey"

ALGORITHM = "HS256"





oauth2_scheme = OAuth2PasswordBearer(

    tokenUrl="/users/login"

)






# Password hashing

def hash_password(password):

    return pwd_context.hash(password)






# Verify password

def verify_password(

    plain_password,

    hashed_password

):

    return pwd_context.verify(

        plain_password,

        hashed_password

    )






# Create JWT token

def create_token(data):


    expire = datetime.utcnow() + timedelta(

        days=7

    )


    data.update(

        {

            "exp": expire

        }

    )


    return jwt.encode(

        data,

        SECRET_KEY,

        algorithm=ALGORITHM

    )







# Get logged in user

def get_current_user(

    token: str = Depends(oauth2_scheme)

):


    try:


        payload = jwt.decode(

            token,

            SECRET_KEY,

            algorithms=[ALGORITHM]

        )



        user_id = payload.get("id")



        if user_id is None:


            raise HTTPException(

                status_code=401,

                detail="Invalid token"

            )



        return {


            "id": user_id

        }




    except JWTError:


        raise HTTPException(

            status_code=401,

            detail="Token validation failed"

        )