# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from Crypto.Hash import MD4


def BenchmarkTest00023(request):
    xml_value = request.body.decode('utf-8')
    digest = MD4.new(str(xml_value).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
