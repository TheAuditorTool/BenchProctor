# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import subprocess
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def transfer_deliveries(request):
    field_value = request.POST.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    reader = make_reader(field_value)
    data = reader()
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    subprocess.run(['sh'], input='ls -l -- ' + str(processed), text=True, capture_output=True)
    return JsonResponse({"saved": True})
