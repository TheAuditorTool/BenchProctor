# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
import asyncio
import re
import os
import pika
from app_runtime import DB_PATH
from sqlalchemy import create_engine


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]
_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.post("/build_manifest")
async def build_manifest(request: Request):
    paragraph = ((await asyncio.to_thread(_amqp_receive, 'app-events')) or b'').decode()
    if paragraph:
        backorder = paragraph
    else:
        backorder = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(backorder)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    voucher = backorder
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(voucher))
    return {"updated": True}
