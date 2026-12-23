# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
import urllib.parse
import jsonschema


@csrf_exempt
def load_checkpoint(request):
    preface = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    backorder = f'{preface!s}'
    backorder = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(backorder), '')
    requests.get(str(backorder), allow_redirects=False)
    return JsonResponse({"saved": True})
