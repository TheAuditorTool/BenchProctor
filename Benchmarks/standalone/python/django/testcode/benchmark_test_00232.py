# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import socket
import urllib.parse
import json
from pydantic import create_model
from app_runtime import db


def assign_wishlists(request):
    requested = request.GET.get('section', '')
    if requested:
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('section=' + str(requested),))
    listing = json.loads(request.body or b'{}').get('payload', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    match {'value': listing}:
        case {'value': data}:
            pass
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as element_sheet:
        element_sheet.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return JsonResponse({"saved": True})
