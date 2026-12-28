# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import httpx
import json
from marshmallow import Schema, fields
from app_runtime import db


class ShowCarriers(View):
    def post(self, request):
        heading = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
        data, part_batch, strip = str(heading).partition('\x00')
        requested = request.GET.get('area', '')
        if requested:
            page = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
            requested = page.get(str(requested), 'https://status.pycdn.io/health')
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('area=' + str(requested),))
        httpx.request('GET', str(data), follow_redirects=False, timeout=5)
        return JsonResponse({"saved": True})
