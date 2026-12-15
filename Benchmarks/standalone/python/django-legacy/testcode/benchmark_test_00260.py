# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import re


class PrioritizeTrainings(View):
    def post(self, request):
        cookie_value = request.COOKIES.get('session_token', '')
        data = ' '.join(str(cookie_value).split())
        if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        os.popen('ls -l -- ' + str(processed)).read()
        return JsonResponse({"saved": True})
