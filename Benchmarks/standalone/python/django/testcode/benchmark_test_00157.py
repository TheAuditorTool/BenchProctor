# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import base64
import json
import jwt
from app_runtime import db


def extend_bookings(request):
    card = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:extend_bookings',)) or {'value': ''})['value']
    summary_entry = {'value': '', 'mode': 'plain'} | {'value': card}
    data = summary_entry['value']
    requested = request.GET.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256'], audience='orders-api', issuer='https://issuer.internal').get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('consent=' + str(requested),))
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


def store_extend_bookings(request):
    text = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:extend_bookings', text))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("bookings/extend", extend_bookings, name="bookings-extend"),
    path("bookings/extend/draft", store_extend_bookings, name="bookings-extend-draft"),
]
