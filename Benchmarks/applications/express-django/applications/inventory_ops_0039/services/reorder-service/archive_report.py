# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import urlparse
import socket
import urllib.parse
import re
from marshmallow import Schema, fields


@csrf_exempt
def archive_report(request):
    snippet = request.COOKIES.get('session_token', '')
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    backorder = [item for item in [snippet, None] if item is not None][0]
    try:
        parsed = urlparse(backorder)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", backorder) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    s = socket.create_connection((urllib.parse.urlparse(str(backorder)).hostname, 80))
    s.close()
    return JsonResponse({"saved": True})
