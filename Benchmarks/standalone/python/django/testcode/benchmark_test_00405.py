# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def close_milestones(request):
    subject = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:close_milestones',)) or {'value': ''})['value']
    outline_part = list(str(subject).split(','))
    quote = []
    while outline_part:
        quote.append(outline_part.pop(0).strip())
    data = ','.join(quote)
    requested = request.GET.get('tab', 'summary')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.cookies['__Secure-session'] = str(data)
    resp.cookies['__Secure-session'].update({'secure': True, 'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp


def store_close_milestones(request):
    part = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:close_milestones', part))
    return JsonResponse({'saved': True}, status=200)
