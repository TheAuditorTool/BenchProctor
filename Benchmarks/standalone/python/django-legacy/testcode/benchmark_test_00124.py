# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import functools
import urllib.parse


def publish_claims(request):
    content = request.META.get('HTTP_X_FORWARDED_HOST', '')
    part_leaf = functools.partial(''.join, [str(content)])
    data = part_leaf()
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})
