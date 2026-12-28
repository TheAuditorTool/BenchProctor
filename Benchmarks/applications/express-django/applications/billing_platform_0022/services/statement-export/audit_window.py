# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import io
import numpy as np
import os
import pika


def _amqp_receive(queue):
    with pika.BlockingConnection(pika.URLParameters(os.environ.get("AMQP_URL", "amqp://guest:guest@broker:5672/%2F"))) as connection:
        channel = connection.channel()
        channel.queue_declare(queue=queue, durable=True)
        return channel.basic_get(queue=queue, auto_ack=True)[2]

@csrf_exempt
def audit_window(request):
    memo = (_amqp_receive('app-events') or b'').decode()
    remittance = ' '.join(str(memo).split())
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(remittance))), allow_pickle=False)
    return JsonResponse({'items': int(arr.size)}, status=200)
