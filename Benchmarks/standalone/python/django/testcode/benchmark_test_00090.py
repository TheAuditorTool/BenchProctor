# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re


class PriceAssets(View):
    def post(self, request):
        forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
        data = str(forwarded_host)[:1048576]
        if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        with open('output.csv', 'a') as fh:
            fh.write(str(processed) + ',data\n')
        return JsonResponse({"saved": True})
