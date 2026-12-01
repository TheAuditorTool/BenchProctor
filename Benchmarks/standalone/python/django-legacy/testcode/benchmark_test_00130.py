# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pathlib import Path


def BenchmarkTest00130(request):
    host_value = request.META.get('HTTP_HOST', '')
    strip_value = lambda v: v.strip()
    data = strip_value(host_value)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    Path('/var/app/data/' + str(processed)).write_text('data')
    return JsonResponse({"saved": True})
