# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
from app_runtime import db, db_conn
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

router = APIRouter()


async def activate_installments(request: Request):
    requested = request.query_params.get('product', '1')
    requested = [row['title'] for row in db_conn.execute('SELECT title FROM articles WHERE id = ?', (requested,))]
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('product=' + str(requested),))
    clause = (await request.body()).decode('utf-8')
    data = clause.decode('utf-8', 'ignore') if isinstance(clause, bytes) else clause
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text("name = '" + str(data) + "'"))).all()
    return {"updated": True}


router.add_api_route("/installments/activate", activate_installments, methods=["POST"])
