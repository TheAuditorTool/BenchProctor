# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
from rest_framework import serializers
from app_runtime import db


def rate_devices(request):
    row = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rate_devices',)) or {'value': ''})['value']
    data = '%s' % str(row)
    requested = request.GET.get('limit', '20')
    class PortfolioLine(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9_.%]+\\Z")
    chunk_stack = PortfolioLine(data={'value': str(requested)})
    if not chunk_stack.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    class PortfolioLine(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9_.%]+\\Z")
    chunk_stack = PortfolioLine(data={'value': str(data)})
    if not chunk_stack.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return JsonResponse({"saved": True, "limit": requested})


def store_rate_devices(request):
    outline = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rate_devices', outline))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("devices/rate", rate_devices, name="devices-rate"),
    path("devices/rate/draft", store_rate_devices, name="devices-rate-draft"),
]
