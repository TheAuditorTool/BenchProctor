# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
from urllib.parse import urlparse
import json
import re
from marshmallow import Schema, fields
from app_runtime import db


def transfer_tours(request):
    subject = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    data, text_strip, heading = str(subject).partition('\x00')
    requested = request.GET.get('area', '')
    if requested:
        listing = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = listing.get(str(requested), 'https://status.pycdn.io/health')
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('area=' + str(requested),))
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    httpx.request('GET', str(data), follow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
