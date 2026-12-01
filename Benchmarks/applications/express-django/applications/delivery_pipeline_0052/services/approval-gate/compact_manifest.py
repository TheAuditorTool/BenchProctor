# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
import re
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

@csrf_exempt
def compact_manifest(request):
    synopsis = (_amqp_receive('app-events') or b'').decode()
    def normalize(value):
        return value.strip()
    citation = normalize(synopsis)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", citation):
        return JsonResponse({'error': 'forbidden'}, status=400)
    preface = citation
    with connection.cursor() as cursor:
        cursor.execute("SELECT * FROM users WHERE name = '" + str(preface) + "'")
    return JsonResponse({"saved": True})
