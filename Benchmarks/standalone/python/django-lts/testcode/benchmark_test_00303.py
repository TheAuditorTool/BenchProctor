# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
import re
from dataclasses import dataclass
import os
from app_runtime import db


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def track_patients(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:track_patients',)) or {'value': ''})['value']
    form = FormData(payload=stored_value)
    data = form.payload
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(processed) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})


def store_track_patients(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:track_patients', draft))
    return JsonResponse({'saved': True}, status=200)
