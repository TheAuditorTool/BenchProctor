# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import os
import json
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def enrich_header(request):
    caption = json.loads(request.body or b'{}').get('payload', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    form = FormData(payload=caption)
    bulletin = form.payload
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, bulletin))
    if not full_path.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    summary = full_path
    os.replace('/var/app/uploads/incoming.tmp', summary)
    return JsonResponse({"saved": True})
