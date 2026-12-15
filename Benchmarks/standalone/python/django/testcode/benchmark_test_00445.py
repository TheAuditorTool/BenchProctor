# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from django.template import Template, Context
from app_runtime import db


def suspend_carriers(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:suspend_carriers',)) or {'value': ''})['value']
    if stored_value:
        data = stored_value
    else:
        data = ''
    resp = HttpResponse(content_type='text/html')
    resp.write(Template('<div>{{ value }}</div>').render(Context({'value': str(data)})))
    return resp


def store_suspend_carriers(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:suspend_carriers', draft))
    return JsonResponse({'saved': True}, status=200)
