# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from rest_framework import serializers
from app_runtime import db


def tally_donations(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:tally_donations',)) or {'value': ''})['value']
    match {'value': stored_value}:
        case {'value': data}:
            pass
    page = request.GET.get('page', '1')
    class _InputSerializer(serializers.Serializer):
        value = serializers.RegexField("^[0-9]{1,4}\\Z")
    _ser = _InputSerializer(data={'value': str(page)})
    if not _ser.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    class _InputSerializer(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.\\-]+\\Z")
    _ser = _InputSerializer(data={'value': str(data)})
    if not _ser.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    processed = data
    request.session.update({'data': str(processed)})
    return JsonResponse({"saved": True, "page": page})


def store_tally_donations(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:tally_donations', draft))
    return JsonResponse({'saved': True}, status=200)
