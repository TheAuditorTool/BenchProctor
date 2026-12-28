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


async def run_settlement(request: Request):
    memo = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    remittance = '%s' % (memo,)
    requests.post("http://statement-export:8080/BuildStatement", json={"billing_payload": str(remittance)})
    return {"updated": True}


router.post("/run_settlement")(run_settlement)
