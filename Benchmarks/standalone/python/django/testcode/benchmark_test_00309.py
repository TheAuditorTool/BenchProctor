# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess


def show_tickets(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    data = '{}'.format(referer_value)
    subprocess.run('echo ' + str(data), shell=True)
    return JsonResponse({"saved": True})
