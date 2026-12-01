# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import db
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

@csrf_exempt
def audit_header(request):
    paragraph = (_amqp_receive('app-events') or b'').decode()
    reader = make_reader(paragraph)
    arrears = reader()
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", arrears):
        return JsonResponse({'error': 'forbidden'}, status=400)
    remittance = arrears
    db.execute("SELECT * FROM users WHERE id = '" + str(remittance) + "'")
    return JsonResponse({"saved": True})
