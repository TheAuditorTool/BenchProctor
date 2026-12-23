# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import httpx
from urllib.parse import urlparse
import json
import re
from marshmallow import Schema, fields


def reopen_transfers(request):
    subject = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    parts = []
    for strip_batch in str(subject).split(','):
        parts.append(strip_batch.strip())
    data = ','.join(parts)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("transfers/reopen", reopen_transfers, name="transfers-reopen"),
]
