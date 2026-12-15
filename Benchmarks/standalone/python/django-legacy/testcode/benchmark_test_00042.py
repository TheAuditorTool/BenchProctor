# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
from app_runtime import db


def split_teams(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:split_teams',)) or {'value': ''})['value']
    data = '%s' % (stored_value,)
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')


def store_split_teams(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:split_teams', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("teams/split", split_teams, name="teams-split"),
    path("teams/split/draft", store_split_teams, name="teams-split-draft"),
]
