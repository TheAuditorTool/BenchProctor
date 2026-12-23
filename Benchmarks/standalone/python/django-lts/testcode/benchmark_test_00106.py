# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
from dataclasses import dataclass
import base64
from pydantic import create_model


@dataclass
class CasebookPiece:
    payload: str
    content_type: str = 'text/plain'

def rate_leads(request):
    detail = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    text_slip = CasebookPiece(payload=detail)
    data = text_slip.payload
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return JsonResponse({"saved": True})
