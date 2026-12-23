# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
import os
from app_runtime import db


def gather_part(excerpt):
    def deliver_record():
        return excerpt.strip()
    return deliver_record

def archive_agreements(request):
    slot_field = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:archive_agreements',)) or {'value': ''})['value']
    piece = gather_part(slot_field)
    data = piece()
    remark = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + remark + '.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


def store_archive_agreements(request):
    topic_batch = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:archive_agreements', topic_batch))
    return JsonResponse({'saved': True}, status=200)
