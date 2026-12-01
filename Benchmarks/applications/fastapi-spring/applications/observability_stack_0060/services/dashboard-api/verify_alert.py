# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import urlparse
from starlette.responses import JSONResponse
import asyncio
import socket
import urllib.parse
import re
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

router = APIRouter()


@router.post("/verify_alert")
async def verify_alert(request: Request):
    memo = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    cohort = '%s' % str(memo)
    parsed = urlparse(cohort)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", cohort) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JSONResponse({'error': 'forbidden host'}, status_code=403)
    gauge = cohort
    s = socket.create_connection((urllib.parse.urlparse(str(gauge)).hostname, 80))
    s.close()
    return {"updated": True}
