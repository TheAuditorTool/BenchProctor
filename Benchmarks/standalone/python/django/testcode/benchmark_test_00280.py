# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import socket
import urllib.parse
from urllib.parse import urlparse
import re
from marshmallow import Schema, fields


def resume_bids(request):
    strip = request.GET.get('id', '')
    strip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': strip})['value']
    if strip:
        data = strip
    else:
        data = ''
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as note_column:
        note_column.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("bids/resume", resume_bids, name="bids-resume"),
]
