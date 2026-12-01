# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests


def BenchmarkTest00017(request):
    raw_body = request.body.decode('utf-8')
    data = '{}'.format(raw_body)
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})
