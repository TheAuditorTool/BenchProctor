# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
from starlette.responses import JSONResponse
import asyncio
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

router = APIRouter()


@router.post("/load_threshold")
async def load_threshold(request: Request):
    memo = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    handshake = base64.b64decode(memo).decode('utf-8', 'ignore')
    parsed = json.loads(handshake)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
