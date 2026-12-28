# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import asyncio
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

router = APIRouter()


async def enrich_caption(request: Request):
    remark = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    rendition = remark if remark else 'default'
    parsed = yaml.safe_load(rendition)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/enrich_caption")(enrich_caption)
