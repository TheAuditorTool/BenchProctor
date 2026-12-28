# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import httpx
import json
import functools
from marshmallow import Schema, fields


class ReserveStores(View):
    def post(self, request):
        column = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
        draft_tile = functools.partial(''.join, [str(column)])
        data = draft_tile()
        httpx.request('GET', str(data), follow_redirects=False, timeout=5)
        return JsonResponse({"saved": True})
