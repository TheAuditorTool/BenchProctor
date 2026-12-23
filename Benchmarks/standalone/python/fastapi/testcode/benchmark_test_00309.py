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


@router.api_route("/campaigns/summarize", methods=["POST"])
async def summarize_campaigns(request: Request):
    posting_entry = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:summarize_campaigns',)) or {'value': ''})['value']
    try:
        posting_entry = int(posting_entry)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = ' + str(posting_entry)))).all()
    return {"updated": True}


@router.api_route("/campaigns/summarize/draft", methods=["POST"])
async def store_summarize_campaigns(request: Request):
    strip = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:summarize_campaigns', strip))
    return JSONResponse({'saved': True}, status_code=200)
