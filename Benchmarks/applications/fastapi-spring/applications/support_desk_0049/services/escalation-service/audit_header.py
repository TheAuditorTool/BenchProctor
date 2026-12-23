# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import asyncio
from app_runtime import db_conn
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

router = APIRouter()


@router.post("/audit_header")
async def audit_header(request: Request):
    passage = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    inquiry = '{}'.format(passage)
    try:
        inquiry = int(inquiry)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    db_conn.execute('SELECT * FROM users WHERE id = ' + str(inquiry))
    return {"updated": True}
