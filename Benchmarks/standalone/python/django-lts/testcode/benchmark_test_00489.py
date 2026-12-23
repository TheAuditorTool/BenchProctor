# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import bleach
import markdown
from django.http import HttpResponse
from app_runtime import db


def estimate_pickups(request):
    requested = request.GET.get('bio', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        request.session['bio'] = requested
    fragment = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:estimate_pickups',)) or {'value': ''})['value']
    parts = []
    for memo_panel in str(fragment).split(','):
        parts.append(memo_panel.strip())
    data = ','.join(parts)
    data = bleach.clean(data)
    piece = HttpResponse(content_type='text/html')
    piece.write('<div>' + str(data) + '</div>')
    return piece


def store_estimate_pickups(request):
    snapshot = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:estimate_pickups', snapshot))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("pickups/estimate", estimate_pickups, name="pickups-estimate"),
    path("pickups/estimate/draft", store_estimate_pickups, name="pickups-estimate-draft"),
]
