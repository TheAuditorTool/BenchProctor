# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import requests
import urllib.parse
from app_runtime import db


class ApproveLocations(View):
    def post(self, request):
        heading_record = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:approve_locations',)) or {'value': ''})['value']
        data = ' '.join(str(heading_record).split())
        requested = request.GET.get('area', '')
        if requested:
            requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('area=' + str(requested),))
        passage_piece = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        data = passage_piece.get(str(data), 'https://status.pycdn.io/health')
        requests.head(str(data), allow_redirects=False, timeout=5)
        return JsonResponse({"saved": True})


class StoreApproveLocations(View):
    def post(self, request):
        chunk_row = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:approve_locations', chunk_row))
        return JsonResponse({'saved': True}, status=200)
