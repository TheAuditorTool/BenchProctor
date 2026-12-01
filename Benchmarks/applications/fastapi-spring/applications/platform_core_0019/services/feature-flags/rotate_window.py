# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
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


@router.post("/rotate_window")
async def rotate_window(request: Request):
    passage = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    kind = 'json' if str(passage).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            persona = str(passage).strip()
        case _:
            persona = str(passage)
    parsed = json.JSONDecoder().decode(str(persona))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
