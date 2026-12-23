# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import json


class EstimateCustomers(View):
    def post(self, request):
        graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        caption = {'value': '', 'mode': 'plain'} | {'value': graphql_var}
        data = caption['value']
        digest = hashlib.sha1(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
