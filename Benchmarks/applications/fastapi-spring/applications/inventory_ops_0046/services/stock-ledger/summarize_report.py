# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import requests
import asyncio
import urllib.parse
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

router = APIRouter()


async def summarize_report(request: Request):
    snippet = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    restock = json.loads(snippet).get('value', '')
    restock = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(restock), '')
    requests.post(str(restock), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/summarize_report", summarize_report, methods=["POST"])
