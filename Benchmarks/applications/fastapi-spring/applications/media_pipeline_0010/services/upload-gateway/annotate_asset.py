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


@router.api_route("/annotate_asset", methods=["POST"])
async def annotate_asset(request: Request):
    phrase = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    rendition = '%s' % str(phrase)
    pickle.loads(base64.b64decode(rendition))
    return {"updated": True}
