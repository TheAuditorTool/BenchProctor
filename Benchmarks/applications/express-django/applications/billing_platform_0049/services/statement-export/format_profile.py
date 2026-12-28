# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from marshmallow import Schema, fields


@csrf_exempt
def format_profile(request):
    citation = request.body.decode('utf-8')
    citation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': citation})['value']
    dunning, _sep, _rest = str(citation).partition('\x00')
    requests.head(str(dunning), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
