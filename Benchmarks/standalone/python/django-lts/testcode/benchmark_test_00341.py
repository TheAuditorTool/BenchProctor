# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def activate_tasks(request):
    memo = request.META.get('HTTP_REFERER', '')
    def recast_stack(chunk_column):
        yield chunk_column
    data = next(recast_stack(memo))
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})
