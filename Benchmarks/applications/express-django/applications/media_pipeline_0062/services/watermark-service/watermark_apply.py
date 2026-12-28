# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import urlparse
import json
import socket
import urllib.parse
import re
from marshmallow import Schema, fields


@csrf_exempt
def apply_watermark(request):
    memo = json.loads(request.body or b'{}').get("media_payload", "")
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    try:
        parsed = urlparse(memo)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", memo) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    s = socket.create_connection((urllib.parse.urlparse(str(memo)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})
