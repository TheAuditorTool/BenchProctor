# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def build_report(request):
    paragraph = request.GET.get('id', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    entries = {'value': paragraph}
    persona = entries.get('value', '')
    persona = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(persona), '')
    httpx.request('GET', str(persona), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
