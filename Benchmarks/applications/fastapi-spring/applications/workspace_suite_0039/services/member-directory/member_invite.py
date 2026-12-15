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


async def invite_member(request: Request):
    headline = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    parts = str(headline).split(',')
    heading = ' '.join(parts)
    requests.post("http://presence-hub:8080/TrackPresence", json={"workspace_payload": str(heading)})
    return {"updated": True}


router.add_api_route("/invite_member", invite_member, methods=["POST"])
