# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
import io
import jsonschema


@csrf_exempt
def fetch_checkpoint(request):
    note = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(note))
    persona = buffer.getvalue()
    handshake = os.path.join('/var/app/data', os.path.basename(persona))
    os.replace('/var/app/uploads/incoming.tmp', handshake)
    return JsonResponse({"saved": True})
