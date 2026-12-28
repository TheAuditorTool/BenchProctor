# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import socket
import urllib.parse
from urllib.parse import urlparse
import json
import re
from pydantic import create_model
from app_runtime import db


def tally_products(request):
    requested = request.GET.get('section', '')
    if requested:
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('section=' + str(requested),))
    page = json.loads(request.body or b'{}').get('payload', '')
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    match {'value': page}:
        case {'value': data}:
            pass
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sample_sheet:
        sample_sheet.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return JsonResponse({"saved": True})
