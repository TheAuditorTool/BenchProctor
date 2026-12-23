# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import json
from app_runtime import db


class ShowSegments(View):
    def post(self, request):
        paragraph = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:show_segments',)) or {'value': ''})['value']
        chunk_slip = str(paragraph).split(',')
        data = ' '.join(chunk_slip)
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


class StoreShowSegments(View):
    def post(self, request):
        outline = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:show_segments', outline))
        return JsonResponse({'saved': True}, status=200)
