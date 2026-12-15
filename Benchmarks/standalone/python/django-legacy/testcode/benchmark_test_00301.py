# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from django.template import Template, Context
from app_runtime import db


def archive_refunds(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:archive_refunds',)) or {'value': ''})['value']
    if stored_value:
        data = stored_value
    else:
        data = ''
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)


def store_archive_refunds(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:archive_refunds', draft))
    return JsonResponse({'saved': True}, status=200)
