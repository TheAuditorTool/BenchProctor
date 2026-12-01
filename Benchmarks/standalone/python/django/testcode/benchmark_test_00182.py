# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def BenchmarkTest00182(request):
    field_value = request.POST.get('field', '')
    reader = make_reader(field_value)
    data = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    subprocess.run('echo ' + str(processed), shell=True)
    return JsonResponse({"saved": True})
