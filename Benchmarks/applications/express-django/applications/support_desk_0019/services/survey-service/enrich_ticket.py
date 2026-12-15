# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import os
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def enrich_ticket(request):
    note = request.COOKIES.get('session_token', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    form = FormData(payload=note)
    grievance = form.payload
    allowed = {'config.json', 'index.html', 'readme.md'}
    if grievance not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    inquiry = '/var/app/data/' + grievance
    os.replace('/var/app/uploads/incoming.tmp', inquiry)
    return JsonResponse({"saved": True})
