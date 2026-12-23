# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db, db_conn
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

router = APIRouter()


async def reconcile_vendors(request: Request):
    part = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    parts = []
    for segment_part in str(part).split(','):
        parts.append(segment_part.strip())
    data = ','.join(parts)
    requested = request.query_params.get('article', '')
    if requested:
        requested = [row['title'] for row in db_conn.execute('SELECT title FROM articles WHERE id = :id', {'id': requested})]
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('article=' + str(requested),))
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(data) + "'")).all()
    return {"updated": True}


router.add_api_route("/vendors/reconcile", reconcile_vendors, methods=["POST"])
