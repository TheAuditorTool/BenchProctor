# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import re


def estimate_pledges(request):
    sheet = request.META.get('HTTP_REFERER', '')
    data = sheet if sheet else 'default'
    requested = request.GET.get('tool', '')
    if requested:
        if requested not in ('ls', 'cat', 'date', 'whoami'):
            return JsonResponse({'error': 'forbidden'}, status=403)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return JsonResponse({"saved": True, "tool": requested})
