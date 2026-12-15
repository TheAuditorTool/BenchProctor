# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import httpx
import json
from marshmallow import Schema, fields


class PlanShipments(View):
    def post(self, request):
        graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        graphql_var = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': graphql_var})['value']
        destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        processed = destinations.get(str(graphql_var), 'https://status.pycdn.io/health')
        httpx.request('GET', str(processed), follow_redirects=False, timeout=5)
        return JsonResponse({"saved": True})
