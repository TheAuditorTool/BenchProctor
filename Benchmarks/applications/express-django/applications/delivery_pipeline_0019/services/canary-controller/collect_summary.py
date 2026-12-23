# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import json
import os
import pika
import importlib


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'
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
def collect_summary(request):
    memo = (_amqp_receive('app-events') or b'').decode()
    form = FormData(payload=memo)
    subject = form.payload
    parsed = json.JSONDecoder(object_hook=_revive_typed).decode(str(subject))
    return JsonResponse({'parsed': str(parsed)}, status=200)
