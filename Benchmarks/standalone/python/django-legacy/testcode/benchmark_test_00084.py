# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pathlib import Path


def BenchmarkTest00084(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    parts = str(origin_value).split(',')
    data = ' '.join(parts)
    Path('/var/app/data/' + str(data)).write_text('data')
    return JsonResponse({"saved": True})
