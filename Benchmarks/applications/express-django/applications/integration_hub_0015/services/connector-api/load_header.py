# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema


@csrf_exempt
def load_header(request):
    note = request.POST.get('field', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    handshake = str(note).replace('\x00', '')
    subprocess.run(['sh'], input='ls -l -- ' + str(handshake), text=True, capture_output=True)
    return JsonResponse({"saved": True})
