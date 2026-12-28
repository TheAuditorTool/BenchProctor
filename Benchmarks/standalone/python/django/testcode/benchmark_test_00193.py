# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from Crypto.Hash import MD4
import functools


class ApproveTours(View):
    def post(self, request):
        strip = request.META.get('HTTP_X_FORWARDED_HOST', '')
        extent_group = functools.partial(''.join, [str(strip)])
        data = extent_group()
        digest = MD4.new(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
