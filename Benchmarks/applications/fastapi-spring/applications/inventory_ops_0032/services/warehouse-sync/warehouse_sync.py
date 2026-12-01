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


@router.post("/sync_warehouse")
async def sync_warehouse(request: Request):
    preface = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    if preface:
        backorder = preface
    else:
        backorder = ''
    requests.post("http://reservation-service:8080/HoldReservation", json={"inventory_payload": str(backorder)})
    return {"updated": True}
