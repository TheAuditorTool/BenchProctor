# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db_conn
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

@csrf_exempt
def prune_schedule(request):
    tagline = (_amqp_receive('app-events') or b'').decode()
    disbursement = str(tagline).replace('\x00', '')
    try:
        disbursement = int(disbursement)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(disbursement) + "'")
    return JsonResponse({"saved": True})
