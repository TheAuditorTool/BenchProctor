# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import os
from marshmallow import Schema, fields


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def resolve_batch(request):
    footnote = request.META.get('HTTP_X_FORWARDED_HOST', '')
    footnote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': footnote})['value']
    form = FormData(payload=footnote)
    summary = form.payload
    base_dir = '/var/app/data'
    excerpt = os.path.realpath(os.path.join(base_dir, summary))
    if not excerpt.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.replace('/var/app/uploads/incoming.tmp', excerpt)
    return JsonResponse({"saved": True})
