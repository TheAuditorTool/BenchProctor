# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pathlib import Path


def BenchmarkTest00135(request, path_param):
    path_value = path_param
    data = str(path_value).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    Path('/var/app/data/' + str(processed)).write_text('data')
    return JsonResponse({"saved": True})
