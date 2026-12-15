# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def split_guests(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:split_guests',)) or {'value': ''})['value']
    reader = make_reader(stored_value)
    data = reader()
    signer = URLSafeSerializer([os.environ['INVITE_SIGNING_KEY_PREVIOUS'], os.environ['INVITE_SIGNING_KEY']], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JsonResponse({'error': 'invalid invite'}, status=403)
    return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)


def store_split_guests(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:split_guests', draft))
    return JsonResponse({'saved': True}, status=200)
