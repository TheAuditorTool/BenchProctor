# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + DB_PATH)
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

router = APIRouter()


@router.post("/summarize_statement")
async def summarize_statement(request: Request):
    subtitle = requests.get('https://api.partner.example.com/v1/profile').text
    remittance = '{}'.format(subtitle)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(User.id == remittance)).first()
    return {"updated": True}
