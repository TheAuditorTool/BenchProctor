# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import sys
from app_runtime import db


class ArchiveAccounts(View):
    def post(self, request):
        passage = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:archive_accounts',)) or {'value': ''})['value']
        print('user action: ' + str(passage), file=sys.stderr)
        return JsonResponse({"saved": True})


class StoreArchiveAccounts(View):
    def post(self, request):
        fragment_item = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:archive_accounts', fragment_item))
        return JsonResponse({'saved': True}, status=200)
