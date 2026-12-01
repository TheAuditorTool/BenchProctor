# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import re
from starlette.responses import JSONResponse
import asyncio
from app_runtime import db
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

router = APIRouter()


@router.post("/publish_receipt")
async def publish_receipt(request: Request):
    synopsis = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    citation = base64.b64decode(synopsis).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", citation):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    preface = citation
    db.execute("SELECT * FROM users WHERE id = '" + str(preface) + "'")
    return {"updated": True}
