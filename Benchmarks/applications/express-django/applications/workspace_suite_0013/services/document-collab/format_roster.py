# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
from app_runtime import db_conn
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

@csrf_exempt
def format_roster(request):
    notice = (_amqp_receive('app-events') or b'').decode()
    memo = base64.b64decode(notice).decode('utf-8', 'ignore')
    db_conn.execute('SELECT * FROM "' + str(memo).replace('"', '""') + '"')
    return JsonResponse({"saved": True})
