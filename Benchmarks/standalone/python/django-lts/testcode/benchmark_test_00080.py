# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from urllib.parse import urlparse
from django.http import HttpResponse
import re


def BenchmarkTest00080(request):
    host_value = request.META.get('HTTP_HOST', '')
    parsed = urlparse(host_value)
    if parsed.scheme not in ("http", "https") or re.search(r"[\x00-\x20\\]", host_value) or not re.fullmatch("^(api\\.prod\\.internal|cdn\\.pycdn\\.io)$", parsed.hostname or ''):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    target_url = host_value
    resp = HttpResponse(status=302)
    resp['Location'] = str(target_url)
    return resp
