# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import os
import pika
import importlib


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]
def _revive_typed(fields):
    type_name = fields.pop('__type__', None)
    if type_name is None:
        return fields
    module_name, _, class_name = type_name.rpartition('.')
    return getattr(importlib.import_module(module_name), class_name)(**fields)

@csrf_exempt
def summarize_batch(request):
    subtitle = (_amqp_receive('app-events') or b'').decode()
    handshake = ' '.join(str(subtitle).split())
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(handshake))
    return JsonResponse({'parsed': str(parsed)}, status=200)
