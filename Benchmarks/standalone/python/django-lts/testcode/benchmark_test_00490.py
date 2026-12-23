# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from urllib.parse import urlparse
import json
import socket
import urllib.parse
import re
from marshmallow import Schema, fields


def extend_carts(request):
    summary = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    detail_entry = {'value': summary}
    data = detail_entry.get('value', '')
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    block = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    block.close()
    return JsonResponse({"saved": True})
