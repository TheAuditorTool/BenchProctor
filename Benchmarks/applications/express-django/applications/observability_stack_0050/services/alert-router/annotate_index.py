# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from pathlib import Path


@csrf_exempt
def annotate_index(request):
    subtitle = request.META.get('HTTP_REFERER', '')
    strip_value = lambda v: v.strip()
    gauge = strip_value(subtitle)
    if not re.fullmatch("^(asc|desc|name|created)$", str(gauge)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    cohort = gauge
    Path('/var/app/data/' + str(cohort)).write_text('data')
    return JsonResponse({"saved": True})
