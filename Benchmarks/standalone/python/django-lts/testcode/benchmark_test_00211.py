# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def list_addresses(request):
    notice = request.META.get('HTTP_REFERER', '')
    data = [item for item in [notice, None] if item is not None][0]
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})
