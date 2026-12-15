# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import asyncio
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

router = APIRouter()


@router.post("/enrich_header")
async def enrich_header(request: Request):
    caption = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    bulletin = '%s' % str(caption)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    summary = destinations.get(str(bulletin), 'https://status.pycdn.io/health')
    requests.head(str(summary), allow_redirects=False, timeout=5)
    return {"updated": True}
