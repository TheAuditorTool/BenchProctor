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
def fetch_checkpoint(request):
    tagline = request.META.get('HTTP_AUTHORIZATION', '')
    form = FormData(payload=tagline)
    ledger = form.payload
    disbursement = os.path.join('/var/app/data', os.path.basename(ledger))
    Path(disbursement).write_text('data')
    return JsonResponse({"saved": True})
