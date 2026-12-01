# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from urllib.parse import unquote
from pathlib import Path


def BenchmarkTest00011(request, path_param):
    path_value = path_param
    data = unquote(path_value)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, data))
    if not full_path.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = full_path
    Path(checked_path).write_text('data')
    return JsonResponse({"saved": True})
