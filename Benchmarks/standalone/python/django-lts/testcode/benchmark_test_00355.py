# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import socket
import urllib.parse
from marshmallow import Schema, fields


def archive_leases(request):
    entry = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
    sheet_record = {'value': entry}
    data = sheet_record.get('value', '')
    page = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = page.get(str(data), 'https://status.pycdn.io/health')
    block = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    block.close()
    return JsonResponse({"saved": True})
