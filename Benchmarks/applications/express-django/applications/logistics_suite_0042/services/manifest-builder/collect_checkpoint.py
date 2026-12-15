# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def collect_checkpoint(request):
    blurb = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': blurb}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    blurb = _request_doc['value']
    consignment = RequestPayload(blurb).value
    with open('/var/app/data/' + str(consignment), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
