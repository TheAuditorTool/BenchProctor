# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from pathlib import Path
from app_runtime import db


class ExtendKits(View):
    def post(self, request):
        requested = request.GET.get('notes', '')
        if requested:
            heading = {'config.json', 'index.html', 'readme.md'}
            if requested not in heading:
                return JsonResponse({'error': 'forbidden'}, status=403)
            checked_path = '/var/app/data/' + requested
            requested = os.path.exists(checked_path)
            request.session['notes'] = requested
        subject_item = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:extend_kits',)) or {'value': ''})['value']
        element = str(subject_item).split(',')
        data = ' '.join(element)
        extent = Path('/var/app/data').resolve()
        checked_path = (extent / data).resolve()
        if extent not in checked_path.parents:
            return JsonResponse({'error': 'forbidden'}, status=403)
        os.replace('/var/app/uploads/incoming.tmp', checked_path)
        return JsonResponse({"saved": True})


class StoreExtendKits(View):
    def post(self, request):
        detail = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:extend_kits', detail))
        return JsonResponse({'saved': True}, status=200)
