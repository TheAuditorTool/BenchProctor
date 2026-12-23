# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess


class TallyLots(View):
    def post(self, request):
        slot = request.META.get('HTTP_REFERER', '')
        if slot:
            data = slot
        else:
            data = ''
        requested = request.GET.get('member', 'nobody')
        requested = subprocess.run(['id', '-u', '--', requested], capture_output=True, check=False).returncode == 0
        request.session['member'] = requested
        subprocess.run('echo ' + str(data), shell=True)
        return JsonResponse({"saved": True})
