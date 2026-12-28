# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from django.template import Template, Context
from app_runtime import db


def schedule_terms(request):
    quote = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:schedule_terms',)) or {'value': ''})['value']
    data = '{}'.format(quote)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)


def store_schedule_terms(request):
    card_group = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:schedule_terms', card_group))
    return JsonResponse({'saved': True}, status=200)
