# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import functools
from pydantic import create_model
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


itinerary_block = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

async def plan_ratings(request: Request):
    memo = request.cookies.get('session_token', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    clause_slip = functools.partial(''.join, [str(memo)])
    data = clause_slip()
    with Session(itinerary_block) as text:
        excerpt = text.scalars(select(User).where(User.name == str(data))).first()
    listing = excerpt.name.lower()
    return JSONResponse({'contact': listing}, status_code=200)
