# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess


class SuspendCarts(View):
    def post(self, request):
        referer_value = request.META.get('HTTP_REFERER', '')
        if referer_value:
            data = referer_value
        else:
            data = ''
        subprocess.check_output('ls -l -- ' + str(data), shell=True)
        return JsonResponse({"saved": True})
