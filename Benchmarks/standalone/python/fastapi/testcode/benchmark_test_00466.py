# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from app_runtime import db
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


@router.post("/wishlists/duplicate")
async def duplicate_wishlists(request: Request):
    strip = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:duplicate_wishlists',)) or {'value': ''})['value']
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(strip) + "'"))).all()
    return {"updated": True}


@router.post("/wishlists/duplicate/draft")
async def store_duplicate_wishlists(request: Request):
    slot_lot = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:duplicate_wishlists', slot_lot))
    return JSONResponse({'saved': True}, status_code=200)
