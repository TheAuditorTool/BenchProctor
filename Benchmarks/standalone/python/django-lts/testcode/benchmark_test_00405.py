# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.http import HttpResponse
import bleach
from app_runtime import db


def rate_contacts(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rate_contacts',)) or {'value': ''})['value']
    data, _sep, _rest = str(stored_value).partition('\x00')
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(data) + '</div>')
    return resp


def store_rate_contacts(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rate_contacts', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("contacts/rate", rate_contacts, name="contacts-rate"),
    path("contacts/rate/draft", store_rate_contacts, name="contacts-rate-draft"),
]
