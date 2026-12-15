# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


_engine = create_engine("sqlite:///" + DB_PATH)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

router = APIRouter()


@router.api_route("/rotate_batch", methods=["POST"])
async def rotate_batch(request: Request):
    snippet = request.headers.get('authorization', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    inquiry = '%s' % (snippet,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(inquiry)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    grievance = inquiry
    with Session(_engine) as _session:
        _session.query(User).from_statement(text('SELECT * FROM users ORDER BY ' + str(grievance))).all()
    return {"updated": True}
