# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib


class ReassignDrivers(View):
    def post(self, request):
        forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
        options = {'value': '', 'mode': 'plain'} | {'value': forwarded_host}
        data = options['value']
        digest = hashlib.md5(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
