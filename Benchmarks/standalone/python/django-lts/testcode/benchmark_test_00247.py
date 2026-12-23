# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import json


class ShowWishlists(View):
    def post(self, request):
        graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        data = str(graphql_var)[:1048576]
        digest = hashlib.new('sha3_256', str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
