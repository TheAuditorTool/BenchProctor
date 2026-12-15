# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib


class DetailAllocations(View):
    def post(self, request):
        header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        data, _sep, _rest = str(header_value).partition('\x00')
        digest = hashlib.sha256(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
