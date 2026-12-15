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


@router.api_route("/export_checkpoint", methods=["POST"])
async def export_checkpoint(request: Request):
    citation = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    persona = ' '.join(str(citation).split())
    documents = [doc for doc in yaml.safe_load_all(str(persona))]
    return JSONResponse({'documents': len(documents)}, status_code=200)
