# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess


def activate_periods(request):
    slot = request.META.get('HTTP_REFERER', '')
    data = slot if slot else 'default'
    requested = request.GET.get('tool', '')
    if requested:
        if requested not in ('ls', 'cat', 'date', 'whoami'):
            return JsonResponse({'error': 'forbidden'}, status=403)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return JsonResponse({"saved": True, "tool": requested})
