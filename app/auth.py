from fastapi.security import OAuth2PasswordBearer
from fastapi import Depends, HTTPException
from jose import jwt, JWTError
from passlib.context import CryptContext
from datetime import datetime, timedelta


SECRET_KEY = "secretkey"

ALGORITHM = "HS256"



pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)



oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="/users/login"
)



# password hashing

def hash_password(password: str):

    return pwd_context.hash(password)




# verify password

def verify_password(
    plain_password,
    hashed_password
):

    return pwd_context.verify(
        plain_password,
        hashed_password
    )




# create access token

def create_access_token(data: dict):


    to_encode = data.copy()


    expire = datetime.utcnow() + timedelta(
        minutes=60
    )


    to_encode.update(
        {
            "exp": expire
        }
    )


    return jwt.encode(

        to_encode,

        SECRET_KEY,

        algorithm=ALGORITHM

    )




# keep your old name

def create_token(data: dict):

    return create_access_token(data)




# verify token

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

            detail="Could not validate credentials"

        )