# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import asyncio
import os
import pika


def make_reader(raw):
    def read():
        return raw.strip()
    return read
def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

router = APIRouter()


@router.api_route("/build_receipt", methods=["POST"])
async def build_receipt(request: Request):
    snippet = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    reader = make_reader(snippet)
    gauge = reader()
    parsed = json.loads(gauge)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
