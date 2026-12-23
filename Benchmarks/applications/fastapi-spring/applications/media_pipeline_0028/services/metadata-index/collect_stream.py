# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import asyncio
from app_runtime import db_conn
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

router = APIRouter()


@router.api_route("/collect_stream", methods=["POST"])
async def collect_stream(request: Request):
    citation = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    def normalize(value):
        return value.strip()
    rendition = normalize(citation)
    db_conn.executemany("UPDATE users SET bio = '" + str(rendition) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}
