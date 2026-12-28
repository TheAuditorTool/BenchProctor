# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import bleach
from django.http import HttpResponse
from django.template import Template, Context
from app_runtime import db


def rate_ratings(request):
    portion = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rate_ratings',)) or {'value': ''})['value']
    data = '{}'.format(portion)
    data = bleach.clean(data)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)


def store_rate_ratings(request):
    paragraph_batch = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rate_ratings', paragraph_batch))
    return JsonResponse({'saved': True}, status=200)
