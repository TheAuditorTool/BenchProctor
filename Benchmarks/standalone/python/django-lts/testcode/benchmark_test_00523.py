# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import os
from pydantic import Field, ValidationError, create_model
from app_runtime import db


def lock_plans(request):
    panel = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:lock_plans',)) or {'value': ''})['value']
    match {'value': panel}:
        case {'value': data}:
            pass
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%\\-]+$")))(value=str(data))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True})


def store_lock_plans(request):
    piece_card = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:lock_plans', piece_card))
    return JsonResponse({'saved': True}, status=200)
