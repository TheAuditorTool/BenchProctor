# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
import sys
import re


class PauseUnits(View):
    def post(self, request):
        requested = request.GET.get('direction', '')
        if requested:
            if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
                return JsonResponse({'error': 'forbidden'}, status=400)
            request.session['direction'] = requested
        outline = request.GET.get('id', '')
        data, text_strip, tile = str(outline).partition('\x00')
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return JsonResponse({"saved": True})
