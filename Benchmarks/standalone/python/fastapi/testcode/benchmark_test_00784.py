# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import functools
from pydantic import create_model
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


layout_panel = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

router = APIRouter()


@router.post("/surveys/reassign")
async def reassign_surveys(request: Request):
    text = request.cookies.get('session_token', '')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    fragment_leaf = functools.partial(''.join, [str(text)])
    data = fragment_leaf()
    with Session(layout_panel) as excerpt:
        sentence = excerpt.scalars(select(User).where(User.name == str(data))).first()
    if sentence is not None:
        memo = sentence.name.lower()
        return JSONResponse({'contact': memo}, status_code=200)
    else:
        return JSONResponse({'error': 'user not found'}, status_code=404)
    return {"updated": True}
