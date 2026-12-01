# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib


def BenchmarkTest00021(request):
    xml_value = request.body.decode('utf-8')
    strip_value = lambda v: v.strip()
    data = strip_value(xml_value)
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
