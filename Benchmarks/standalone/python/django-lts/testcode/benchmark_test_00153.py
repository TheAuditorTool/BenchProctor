# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pathlib import Path


def BenchmarkTest00153(request):
    field_value = request.POST.get('field', '')
    strip_value = lambda v: v.strip()
    data = strip_value(field_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    Path('/var/app/data/' + str(processed)).write_text('data')
    return JsonResponse({"saved": True})
