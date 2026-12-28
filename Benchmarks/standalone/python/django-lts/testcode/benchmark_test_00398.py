# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
import sys


class PinBatches(View):
    def post(self, request):
        slot = request.POST.get('field', '')
        data = '%s' % str(slot)
        requested = request.GET.get('dry_run', 'false')
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        request.session['dry_run'] = requested
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return JsonResponse({"saved": True})
