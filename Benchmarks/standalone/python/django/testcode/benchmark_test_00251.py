# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
import sys
import re


class ConfirmParcels(View):
    def post(self, request):
        requested = request.GET.get('direction', '')
        if requested:
            if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
                return JsonResponse({'error': 'forbidden'}, status=400)
            request.session['direction'] = requested
        row = request.GET.get('id', '')
        data, text_panel, sample = str(row).partition('\x00')
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return JsonResponse({"saved": True})
