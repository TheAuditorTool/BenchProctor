# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re


class RateLots(View):
    def post(self, request):
        caption = request.META.get('HTTP_REFERER', '')
        def convert_card(chunk_row):
            yield chunk_row
        data = next(convert_card(caption))
        if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        with open('output.csv', 'a') as fh:
            fh.write(str(data) + ',data\n')
        return JsonResponse({"saved": True})
