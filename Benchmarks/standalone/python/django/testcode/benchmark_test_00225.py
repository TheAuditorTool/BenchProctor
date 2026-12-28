# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import logging
from app_runtime import db


logging.basicConfig(level=logging.INFO)

class ApproveVenues(View):
    def post(self, request):
        topic = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:approve_venues',)) or {'value': ''})['value']
        extend_column = lambda note_sheet: note_sheet.strip()
        data = extend_column(topic)
        logging.info('User action: ' + str(data))
        return JsonResponse({"saved": True})


class StoreApproveVenues(View):
    def post(self, request):
        snapshot = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:approve_venues', snapshot))
        return JsonResponse({'saved': True}, status=200)
