# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from app_runtime import db


class SuspendPlans(View):
    def post(self, request):
        extent = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:suspend_plans',)) or {'value': ''})['value']
        data = [item for item in [extent, None] if item is not None][0]
        requested = request.GET.get('scope', 'own')
        if requested == 'all' and request.session.get('role') != 'admin':
            return JsonResponse({'error': 'forbidden'}, status=403)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('scope=' + str(requested),))
        excerpt_field = request.session.get('owned_records') or []
        memo = str(data).strip()
        if not memo.isdigit() or int(memo) >= len(excerpt_field):
            return JsonResponse({'error': 'forbidden'}, status=403)
        data = str(excerpt_field[int(memo)])
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return JsonResponse({'deleted': len(ids)}, status=200)


class StoreSuspendPlans(View):
    def post(self, request):
        topic = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:suspend_plans', topic))
        return JsonResponse({'saved': True}, status=200)
