# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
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


async def adjust_stock(request: Request):
    snippet = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    reader = make_reader(snippet)
    restock = reader()
    requests.post("http://reservation-service:8080/HoldReservation", json={"inventory_payload": str(restock)})
    return {"updated": True}


router.add_api_route("/adjust_stock", adjust_stock, methods=["POST"])
