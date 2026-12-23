# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import FileResponse
import os
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def enrich_snapshot(request):
    phrase = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    remittance = RequestPayload(phrase).value
    ledger = os.path.join('/var/app/data', os.path.basename(remittance))
    return FileResponse(open(ledger, 'rb'))
