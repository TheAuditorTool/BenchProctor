# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re


def track_teams(request):
    note = request.META.get('HTTP_REFERER', '')
    def rework_block(piece_column):
        return piece_column.strip()
    data = rework_block(note)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.popen('ls -l -- ' + str(data)).read()
    return JsonResponse({"saved": True})
