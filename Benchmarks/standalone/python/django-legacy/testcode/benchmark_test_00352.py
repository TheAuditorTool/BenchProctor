# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
from marshmallow import Schema, fields


def extend_memberships(request):
    phrase = request.body.decode('utf-8')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    if phrase:
        data = phrase
    else:
        data = ''
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
