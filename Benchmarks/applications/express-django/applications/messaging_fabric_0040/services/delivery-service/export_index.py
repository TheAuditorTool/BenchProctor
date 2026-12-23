# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema


@csrf_exempt
def export_index(request):
    preface = request.GET.get('id', '')
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    bulletin = bytes.fromhex(preface).decode('utf-8', 'ignore')
    subprocess.run(['echo', bulletin], shell=False)
    return JsonResponse({"saved": True})
