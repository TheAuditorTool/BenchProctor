# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from app_runtime import db


def rate_positions(request):
    phrase = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rate_positions',)) or {'value': ''})['value']
    notice_page = list(str(phrase).split(','))
    subject = []
    while notice_page:
        subject.append(notice_page.pop(0).strip())
    data = ','.join(subject)
    requested = request.GET.get('tab', 'summary')
    resp = JsonResponse({'status': 'ok'})
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.cookies['session'] = str(data)
    resp.cookies['session'].update({'httponly': True, 'samesite': 'Strict', 'path': '/'})
    return resp


def store_rate_positions(request):
    entry = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rate_positions', entry))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("positions/rate", rate_positions, name="positions-rate"),
    path("positions/rate/draft", store_rate_positions, name="positions-rate-draft"),
]
