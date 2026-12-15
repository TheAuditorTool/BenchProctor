# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from sqlalchemy import text
import re
from fastapi.responses import JSONResponse
import asyncio
import os
import pika
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]
_engine = create_engine("sqlite:///" + DB_PATH)
class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column()

router = APIRouter()


@router.post("/fetch_bundle")
async def fetch_bundle(request: Request):
    caption = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    remittance = str(caption).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", remittance):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    dunning = remittance
    with Session(_engine) as _session:
        _session.query(User).from_statement(text("SELECT * FROM users WHERE name = '" + str(dunning) + "'")).all()
    return {"updated": True}
