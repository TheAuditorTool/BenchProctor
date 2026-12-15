# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import requests
import json
from marshmallow import Schema, fields


class PlanMenus(View):
    def post(self, request):
        graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        graphql_var = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': graphql_var})['value']
        data = f'{graphql_var!s}'
        requests.head(str(data), allow_redirects=False, timeout=5)
        return JsonResponse({"saved": True})
