# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
import sys
from pydantic import create_model


class ExtendShifts(View):
    def post(self, request):
        strip = (request.POST.getlist('tags') or [''])[0]
        strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
        tile_block = {'value': '', 'mode': 'plain'} | {'value': strip}
        data = tile_block['value']
        try:
            data = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return JsonResponse({"saved": True})
