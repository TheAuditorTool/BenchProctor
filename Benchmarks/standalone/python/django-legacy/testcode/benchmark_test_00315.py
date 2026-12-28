# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from app_runtime import db
from django.contrib.auth.models import User


class ConfirmAppointments(View):
    def post(self, request):
        quote = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:confirm_appointments',)) or {'value': ''})['value']
        data = str(quote).replace('\x00', '')
        requested = request.GET.get('per_page', '25')
        try:
            requested = int(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid integer'}, status=400)
        request.session['per_page'] = requested
        User.objects.filter(id=data).first()
        return JsonResponse({"saved": True})


class StoreConfirmAppointments(View):
    def post(self, request):
        listing_block = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:confirm_appointments', listing_block))
        return JsonResponse({'saved': True}, status=200)
