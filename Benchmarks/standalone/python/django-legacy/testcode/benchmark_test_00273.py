# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jwt
from app_runtime import db


def regroup_row(paragraph):
    def assemble_slip():
        return paragraph.strip()
    return assemble_slip

class TallyReservations(View):
    def post(self, request):
        sentence_row = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:tally_reservations',)) or {'value': ''})['value']
        piece = regroup_row(sentence_row)
        data = piece()
        token = jwt.decode_complete(str(data), options={'verify_signature': False})
        claims = token['payload']
        return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


class StoreTallyReservations(View):
    def post(self, request):
        remark = request.POST.get('draft', '')
        db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:tally_reservations', remark))
        return JsonResponse({'saved': True}, status=200)
