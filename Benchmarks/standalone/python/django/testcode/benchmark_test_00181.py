# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib.auth.models import User
from app_runtime import db


class TallyEstimates(View):
    def post(self, request):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:tally_estimates',)) or {'value': ''})['value']
        data = f'{stored_value!s}'
        user = User.objects.filter(username=str(data)).first()
        contact = user.email.lower()
        return JsonResponse({'contact': contact}, status=200)


class StoreTallyEstimates(View):
    def post(self, request):
        draft = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:tally_estimates', draft))
        return JsonResponse({'saved': True}, status=200)
