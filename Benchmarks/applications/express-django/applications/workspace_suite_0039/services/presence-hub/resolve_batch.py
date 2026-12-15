# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import re
from app_runtime import db_conn
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

@csrf_exempt
def resolve_batch(request):
    headline = (_amqp_receive('app-events') or b'').decode()
    heading = json.loads(headline).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", heading):
        return JsonResponse({'error': 'forbidden'}, status=400)
    footnote = heading
    db_conn.executemany("UPDATE users SET bio = '" + str(footnote) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
