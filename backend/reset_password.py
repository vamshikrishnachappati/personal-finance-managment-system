
from getpass import getpass
from database import SessionLocal
from models import User
from security import hash_password

db = SessionLocal()

try:
    email = input("Enter registered email: ")
    new_password = getpass("Enter new password: ")

    user = db.query(User).filter(User.email == email).first()

    if user:
        user.hashed_password = hash_password(new_password)
        db.commit()
        print("Password reset successful!")
    else:
        print("User not found!")

finally:
    db.close()
