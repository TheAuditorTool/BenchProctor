# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import asyncio
from sqlalchemy import text
import os
import pika
from app_runtime import DB_PATH
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy import select
from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]
_engine = create_engine("sqlite:///" + DB_PATH)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)

router = APIRouter()


@router.post("/annotate_record")
async def annotate_record(request: Request):
    notice = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    memo = notice.decode('utf-8', 'ignore') if isinstance(notice, bytes) else notice
    with Session(_engine) as _session:
        _session.scalars(select(User).where(text('id = :id').bindparams(id=memo))).all()
    return {"updated": True}
