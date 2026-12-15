# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import jsonschema


@csrf_exempt
def format_bundle(request):
    tagline = request.GET.get('id', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    if tagline:
        inquiry = tagline
    else:
        inquiry = ''
    os.popen('ls -l -- ' + str(inquiry)).read()
    return JsonResponse({"saved": True})
