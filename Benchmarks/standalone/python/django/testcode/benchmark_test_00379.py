# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess


def suspend_customers(request):
    section = request.META.get('HTTP_REFERER', '')
    if section:
        data = section
    else:
        data = ''
    requested = request.GET.get('member', 'nobody')
    requested = subprocess.run(['id', '-u', '--', requested], capture_output=True, check=False).returncode == 0
    request.session['member'] = requested
    subprocess.run(['echo', data], shell=False)
    return JsonResponse({"saved": True})
