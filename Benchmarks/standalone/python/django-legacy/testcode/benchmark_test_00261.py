# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import re
from marshmallow import Schema, fields


def reshape_extent(topic_batch):
    def deliver_record():
        return topic_batch.strip()
    return deliver_record

def schedule_vendors(request):
    block = request.META.get('HTTP_HOST', '')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    topic = reshape_extent(block)
    data = topic()
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
