# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
from pydantic import create_model
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

router = APIRouter()


async def lock_expenses(request: Request):
    phrase = getattr((await request.form()).get('upload'), 'filename', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    if phrase:
        data = phrase
    else:
        data = ''
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = :id').bindparams(id=data))).all()
    return {"updated": True}


router.add_api_route("/expenses/lock", lock_expenses, methods=["POST"])
