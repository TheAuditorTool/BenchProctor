# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib


class EstimateSeasons(View):
    def post(self, request):
        forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
        data = str(forwarded_host).replace('\x00', '')
        digest = hashlib.new('blake2b', str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
