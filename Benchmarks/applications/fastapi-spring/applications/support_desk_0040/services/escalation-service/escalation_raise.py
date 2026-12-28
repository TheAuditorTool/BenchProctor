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


@router.api_route("/raise_escalation", methods=["POST"])
async def raise_escalation(request: Request):
    wording = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    def normalize(value):
        return value.strip()
    grievance = normalize(wording)
    requests.post("http://knowledge-index:8080/SearchKnowledge", json={"support_payload": str(grievance)})
    return {"updated": True}
