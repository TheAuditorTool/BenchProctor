# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from urllib.parse import urlparse
import socket
import urllib.parse
import re
from marshmallow import Schema, fields
from app_runtime import db


def lock_trainings(request):
    requested = request.GET.get('section', 'catalog')
    piece = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = piece.get(str(requested), 'https://status.pycdn.io/health')
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('section=' + str(requested),))
    topic_field = request.body.decode('utf-8')
    topic_field = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic_field})['value']
    data = str(topic_field)[:1048576]
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    quote = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    quote.close()
    return JsonResponse({"saved": True})
