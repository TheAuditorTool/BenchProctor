# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
import re
from app_runtime import db


class TrackWishlists(View):
    def post(self, request):
        stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:track_wishlists',)) or {'value': ''})['value']
        data = ' '.join(str(stored_value).split())
        if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        subprocess.run('echo ' + str(data), shell=True)
        return JsonResponse({"saved": True})


class StoreTrackWishlists(View):
    def post(self, request):
        draft = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:track_wishlists', draft))
        return JsonResponse({'saved': True}, status=200)
