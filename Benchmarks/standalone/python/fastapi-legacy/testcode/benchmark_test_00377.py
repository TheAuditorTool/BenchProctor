# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
from app_runtime import db_conn
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

router = APIRouter()


@router.api_route("/pickups/submit", methods=["POST"])
async def submit_pickups(request: Request):
    record = request.headers.get('x-custom-header', '')
    data = '%s' % (record,)
    requested = request.query_params.get('product', '1')
    requested = [row['name'] for row in db_conn.execute('SELECT name FROM products WHERE id = :id', {'id': requested})]
    request.session['product'] = requested
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM "' + str(data).replace('"', '""') + '"')).all()
    return {"updated": True}
