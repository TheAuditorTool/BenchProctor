# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pathlib import Path


def BenchmarkTest00167(request, path_param):
    path_value = path_param
    data = f'{path_value!s}'
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    Path(checked_path).write_text('data')
    return JsonResponse({"saved": True})
