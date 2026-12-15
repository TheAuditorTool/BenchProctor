# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import socket
import urllib.parse
from urllib.parse import urlparse
import json
import re
from marshmallow import Schema, fields


@csrf_exempt
def audit_policy(request):
    footnote = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    footnote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': footnote})['value']
    remittance = ' '.join(str(footnote).split())
    try:
        parsed = urlparse(remittance)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", remittance) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    arrears = remittance
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(arrears)).hostname, 80))
    return JsonResponse({"saved": True})
