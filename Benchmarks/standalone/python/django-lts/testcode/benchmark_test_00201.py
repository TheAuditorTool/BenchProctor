# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from Crypto.Hash import SHA256


def BenchmarkTest00201(request):
    xml_value = request.body.decode('utf-8')
    parts = str(xml_value).split(',')
    data = ' '.join(parts)
    digest = SHA256.new(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
