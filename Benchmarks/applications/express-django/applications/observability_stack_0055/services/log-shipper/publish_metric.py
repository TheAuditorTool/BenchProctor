# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import httpx
from urllib.parse import urlparse
import re
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def publish_metric(request):
    notice = request.COOKIES.get('session_token', '')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    reader = make_reader(notice)
    gauge = reader()
    try:
        parsed = urlparse(gauge)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", gauge) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    cohort = gauge
    httpx.request('GET', str(cohort), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
