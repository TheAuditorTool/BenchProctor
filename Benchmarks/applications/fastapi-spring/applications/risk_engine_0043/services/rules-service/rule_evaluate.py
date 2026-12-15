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


async def evaluate_rule(request: Request):
    notice = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    verdict = notice.decode('utf-8', 'ignore') if isinstance(notice, bytes) else notice
    requests.post("http://screening-service:8080/RunScreening", json={"risk_payload": str(verdict)})
    return {"updated": True}


router.add_api_route("/evaluate_rule", evaluate_rule, methods=["POST"])
