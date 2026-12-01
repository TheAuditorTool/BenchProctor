# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import re
from app_runtime import db
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

@csrf_exempt
def enrich_roster(request):
    subtitle = (_amqp_receive('app-events') or b'').decode()
    handshake = base64.b64decode(subtitle).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    notice = handshake
    db.execute('SELECT * FROM users ORDER BY ' + str(notice))
    return JsonResponse({"saved": True})
