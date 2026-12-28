# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import asyncio
import re
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

router = APIRouter()


@router.post("/archive_snapshot")
async def archive_snapshot(request: Request):
    wording = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    handshake = re.fullmatch(r'(.*)', str(wording), re.DOTALL).group(1)
    documents = [doc for doc in yaml.load_all(str(handshake), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
