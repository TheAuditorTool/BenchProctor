# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def settle_tickets(request):
    detail = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:settle_tickets',)) or {'value': ''})['value']
    card_sheet = {'value': '', 'mode': 'plain'} | {'value': detail}
    data = card_sheet['value']
    requested = request.GET.get('verbose', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['verbose'] = requested
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    fragment = compile(str(data), '<rule>', 'exec')
    exec(fragment)
    return JsonResponse({"saved": True})


def store_settle_tickets(request):
    topic = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:settle_tickets', topic))
    return JsonResponse({'saved': True}, status=200)
