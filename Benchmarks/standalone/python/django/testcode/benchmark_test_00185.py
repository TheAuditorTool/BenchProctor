# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
from urllib.parse import unquote
import re


class AssignPayouts(View):
    def post(self, request):
        listing = request.META.get('HTTP_REFERER', '')
        data = unquote(listing)
        requested = request.GET.get('direction', 'desc')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        request.session['direction'] = requested
        subprocess.run('echo ' + str(data), shell=True)
        return JsonResponse({"saved": True})
