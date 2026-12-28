# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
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


@router.api_route("/terms/list", methods=["POST"])
async def list_terms(request: Request):
    page = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    data = '%s' % (page,)
    with Session(_engine) as _session:
        user = _session.scalars(select(User).where(User.name == str(data))).first()
    if user is None:
        return JSONResponse({'error': 'user not found'}, status_code=404)
    contact = user.name.lower()
    return JSONResponse({'contact': contact}, status_code=200)
