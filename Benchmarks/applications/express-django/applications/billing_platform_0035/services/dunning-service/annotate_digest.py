# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
import urllib.parse
from marshmallow import Schema, fields


@csrf_exempt
def annotate_digest(request):
    subject = request.GET.get('id', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    kind = 'json' if str(subject).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            arrears = str(subject).strip()
        case _:
            arrears = str(subject)
    arrears = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(arrears), '')
    httpx.request('GET', str(arrears), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
