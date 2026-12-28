# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap3
import os
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


def duplicate_contracts(request):
    portion = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:duplicate_contracts',)) or {'value': ''})['value']
    def arrange_entry(chunk_card):
        yield chunk_card
    data = next(arrange_entry(portion))
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})


def store_duplicate_contracts(request):
    text = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:duplicate_contracts', text))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("contracts/duplicate", duplicate_contracts, name="contracts-duplicate"),
    path("contracts/duplicate/draft", store_duplicate_contracts, name="contracts-duplicate-draft"),
]
