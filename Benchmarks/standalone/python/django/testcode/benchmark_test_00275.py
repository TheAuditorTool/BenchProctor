# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from Crypto.Hash import SHA3_256
import json


class PlanGrants(View):
    def post(self, request):
        excerpt_group = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        page_record = 'json' if str(excerpt_group).lstrip().startswith('{') else 'text'
        match page_record:
            case 'json':
                data = str(excerpt_group).strip()
            case _:
                data = str(excerpt_group)
        digest = SHA3_256.new(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
