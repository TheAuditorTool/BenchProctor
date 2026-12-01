# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib


def BenchmarkTest00045(request):
    host_value = request.META.get('HTTP_HOST', '')
    digest = hashlib.sha3_256(str(host_value).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
