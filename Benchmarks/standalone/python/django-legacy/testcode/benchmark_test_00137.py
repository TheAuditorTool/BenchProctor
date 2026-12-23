# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from urllib.parse import urlparse
import socket
import urllib.parse
import re
from marshmallow import Schema, fields


def reopen_registrations(request):
    subject = request.body.decode('utf-8')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    data = '%s' % str(subject)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    outline_panel = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    outline_panel.close()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("registrations/reopen", reopen_registrations, name="registrations-reopen"),
]
