# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import os
from pathlib import Path


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def publish_index(request):
    headline = request.body.decode('utf-8')
    form = FormData(payload=headline)
    verdict = form.payload
    grievance = os.path.join('/var/app/data', os.path.basename(verdict))
    Path(grievance).write_text('data')
    return JsonResponse({"saved": True})
