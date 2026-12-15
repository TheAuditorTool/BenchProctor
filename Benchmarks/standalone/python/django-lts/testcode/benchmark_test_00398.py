# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from Crypto.Hash import MD4


class SplitInspections(View):
    def post(self, request):
        forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
        parts = []
        for token in str(forwarded_host).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        digest = MD4.new(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
