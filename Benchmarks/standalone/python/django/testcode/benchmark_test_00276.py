# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def restore_credits(request):
    record = json.loads(request.body or b'{}').get('payload', '')
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    data = str(record)[:1048576]
    block_batch = json.loads(str(data))
    if block_batch is not None:
        draft = block_batch.get('plan', 'basic')
        return JsonResponse({'plan': str(draft)}, status=200)
    else:
        return JsonResponse({'error': 'no settings'}, status=400)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("credits/restore", restore_credits, name="credits-restore"),
]
