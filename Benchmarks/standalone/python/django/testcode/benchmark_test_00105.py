# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def summarize_vouchers(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    data, _sep, _rest = str(referer_value).partition('\x00')
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    if match is not None:
        domain = match.group(1)
        return JsonResponse({'domain': domain}, status=200)
    else:
        return JsonResponse({'error': 'not an email address'}, status=400)
    return JsonResponse({"saved": True})
