# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from app_runtime import db


class ReconcileAgreements(View):
    def post(self, request):
        page = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reconcile_agreements',)) or {'value': ''})['value']
        data = ' '.join(str(page).split())
        requested = request.GET.get('visibility', 'own')
        if requested == 'all' and request.session.get('role') != 'admin':
            return JsonResponse({'error': 'forbidden'}, status=403)
        request.session['visibility'] = requested
        record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
        return JsonResponse({'record': dict(record) if record else None}, status=200)


class StoreReconcileAgreements(View):
    def post(self, request):
        part_strip = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reconcile_agreements', part_strip))
        return JsonResponse({'saved': True}, status=200)
