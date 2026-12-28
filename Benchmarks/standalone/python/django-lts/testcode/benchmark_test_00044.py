# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import httpx
import json
import functools
from marshmallow import Schema, fields


class RestoreRatings(View):
    def post(self, request):
        passage = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
        title_field = functools.partial(''.join, [str(passage)])
        data = title_field()
        piece = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        data = piece.get(str(data), 'https://status.pycdn.io/health')
        httpx.request('GET', str(data), follow_redirects=False, timeout=5)
        return JsonResponse({"saved": True})
