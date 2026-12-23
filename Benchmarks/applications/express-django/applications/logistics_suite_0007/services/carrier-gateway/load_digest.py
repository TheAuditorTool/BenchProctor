# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema


@csrf_exempt
def load_digest(request):
    footnote = request.GET.get('id', '')
    _request_doc = {'value': footnote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    footnote = _request_doc['value']
    strip_value = lambda v: v.strip()
    consignment = strip_value(footnote)
    subprocess.run(['sh'], input='ls -l -- ' + str(consignment), text=True, capture_output=True)
    return JsonResponse({"saved": True})
