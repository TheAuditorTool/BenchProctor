# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from dataclasses import dataclass
from django.http import FileResponse
import json
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def merge_payout(request):
    headline = json.loads(request.body or b'{}').get('payload', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    form = FormData(payload=headline)
    ledger = form.payload
    return FileResponse(open('/var/app/data/' + str(ledger), 'rb'))
