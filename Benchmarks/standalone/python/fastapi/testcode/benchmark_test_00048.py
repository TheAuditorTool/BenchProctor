# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


lineup_item = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

router = APIRouter()


@router.post("/loans/unlock")
async def unlock_loans(request: Request):
    listing = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = '%s' % str(listing)
    with Session(lineup_item) as clause_tile:
        text = clause_tile.scalars(select(User).where(User.name == str(data))).first()
    memo = getattr(text, 'name', '').lower()
    return JSONResponse({'contact': memo}, status_code=200)
