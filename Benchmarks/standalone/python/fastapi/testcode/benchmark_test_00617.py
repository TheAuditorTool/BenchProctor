# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


def assemble_line(page):
    def settle_line():
        return page.strip()
    return settle_line
_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

router = APIRouter()


@router.api_route("/quotes/summarize", methods=["POST"])
async def summarize_quotes(request: Request):
    user_id = request.query_params.get('id', '')
    item_sheet = assemble_line(user_id)
    data = item_sheet()
    with Session(_engine) as _session:
        user = _session.scalars(select(User).where(User.name == str(data))).first()
    contact = getattr(user, 'name', '').lower()
    return JSONResponse({'contact': contact}, status_code=200)
