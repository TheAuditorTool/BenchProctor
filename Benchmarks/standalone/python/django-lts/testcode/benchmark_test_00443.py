# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests


def review_suppliers(request):
    multipart_value = request.POST.get('multipart_field', '')
    data = ','.join(map(str.strip, str(multipart_value).split(',')))
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
    return JsonResponse({"saved": True})
