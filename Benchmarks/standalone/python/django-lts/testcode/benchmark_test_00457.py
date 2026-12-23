# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import sys
from app_runtime import db


def archive_transfers(request):
    sheet = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:archive_transfers',)) or {'value': ''})['value']
    data = '%s' % str(sheet)
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})


def store_archive_transfers(request):
    strip_unit = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:archive_transfers', strip_unit))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("transfers/archive", archive_transfers, name="transfers-archive"),
    path("transfers/archive/draft", store_archive_transfers, name="transfers-archive-draft"),
]
