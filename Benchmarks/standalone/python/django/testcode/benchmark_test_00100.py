# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def BenchmarkTest00100(request):
    upload_name = request.FILES['upload'].name
    reader = make_reader(upload_name)
    data = reader()
    parsed = yaml.safe_load(data)
    return JsonResponse({'parsed': str(parsed)}, status=200)
