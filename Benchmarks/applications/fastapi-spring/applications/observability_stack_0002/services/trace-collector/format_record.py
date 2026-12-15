# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import asyncio
import base64
import pickle
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

router = APIRouter()


@router.post("/format_record")
async def format_record(request: Request):
    headline = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    cohort = [item for item in [headline, None] if item is not None][0]
    pickle.loads(base64.b64decode(cohort))
    return {"updated": True}
