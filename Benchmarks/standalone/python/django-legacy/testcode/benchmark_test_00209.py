# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess


def BenchmarkTest00209(request):
    field_value = request.POST.get('field', '')
    parts = str(field_value).split(',')
    data = ' '.join(parts)
    subprocess.run('echo ' + str(data), shell=True)
    return JsonResponse({"saved": True})
