# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def restore_jobs(request):
    heading = request.META.get('HTTP_REFERER', '')
    data = str(heading).replace('\x00', '')
    detail_entry = re.match(r'^[^@]+@([^@]+)$', str(data))
    if detail_entry is not None:
        panel = detail_entry.group(1)
        return JsonResponse({'domain': panel}, status=200)
    else:
        return JsonResponse({'error': 'not an email address'}, status=400)
    return JsonResponse({"saved": True})
