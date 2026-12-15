# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import jsonschema


@csrf_exempt
def compact_policy(request):
    note = request.GET.get('id', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    if note:
        addendum = note
    else:
        addendum = ''
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', addendum)
    return JsonResponse({"saved": True})
