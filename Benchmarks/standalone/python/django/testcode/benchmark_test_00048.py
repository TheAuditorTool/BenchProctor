# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
from rest_framework import serializers
from app_runtime import db


class LockDevices(View):
    def post(self, request):
        item = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:lock_devices',)) or {'value': ''})['value']
        data = '%s' % str(item)
        requested = request.GET.get('limit', '20')
        class LedgerStrip(serializers.Serializer):
            value = serializers.RegexField("^[a-zA-Z0-9_.%]+\\Z")
        tile_extent = LedgerStrip(data={'value': str(requested)})
        if not tile_extent.is_valid():
            return JsonResponse({'error': 'invalid input'}, status=400)
        subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
        return JsonResponse({"saved": True, "limit": requested})


class StoreLockDevices(View):
    def post(self, request):
        outline = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:lock_devices', outline))
        return JsonResponse({'saved': True}, status=200)
