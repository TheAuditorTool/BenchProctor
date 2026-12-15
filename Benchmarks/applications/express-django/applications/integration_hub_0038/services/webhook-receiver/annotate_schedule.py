# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

@csrf_exempt
def annotate_schedule(request):
    passage = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    handshake = RequestPayload(passage).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", handshake):
        return JsonResponse({'error': 'forbidden'}, status=400)
    caption = handshake
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(caption))
    return JsonResponse({"saved": True})
