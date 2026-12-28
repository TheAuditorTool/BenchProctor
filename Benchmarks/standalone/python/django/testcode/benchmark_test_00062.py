# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


class TrackSeasons(View):
    def post(self, request):
        requested = request.GET.get('duplicate_of', '')
        if requested:
            record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
            if record is None or record['owner'] != request.session.get('user'):
                return JsonResponse({'error': 'forbidden'}, status=403)
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('duplicate_of=' + str(requested),))
        slot = (request.POST.getlist('tags') or [''])[0]
        slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
        data = [item for item in [slot, None] if item is not None][0]
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return JsonResponse({'deleted': len(ids)}, status=200)
