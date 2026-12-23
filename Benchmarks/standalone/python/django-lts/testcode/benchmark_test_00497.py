# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re


def transfer_branches(request):
    topic = request.META.get('HTTP_REFERER', '')
    def regroup_line(memo_tile):
        return memo_tile.strip()
    data = regroup_line(topic)
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.popen('ls -l -- ' + str(data)).read()
    return JsonResponse({"saved": True})
