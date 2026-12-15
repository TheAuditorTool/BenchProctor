# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import sys
import re
from dataclasses import dataclass
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def price_bids(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    form = FormData(payload=upload_text)
    data = form.payload
    processed = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    print('user action: ' + str(processed), file=sys.stderr)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("bids/price", price_bids, name="bids-price"),
]
