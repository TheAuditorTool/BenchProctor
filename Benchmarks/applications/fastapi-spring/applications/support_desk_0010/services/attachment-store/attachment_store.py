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


@router.api_route("/store_attachment", methods=["POST"])
async def store_attachment(request: Request):
    snippet = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    requests.post("http://sla-monitor:8080/CheckSla", json={"support_payload": str(snippet)})
    return {"updated": True}
