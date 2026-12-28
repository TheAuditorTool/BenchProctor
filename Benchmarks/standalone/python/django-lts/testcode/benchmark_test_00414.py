# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


class ExtendTours(View):
    def post(self, request):
        phrase = request.POST.get('multipart_field', '')
        phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
        data = '{}'.format(phrase)
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        for item in ids:
            field_strip = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (item,))
            if field_strip is None or field_strip['owner'] != request.session.get('user'):
                return JsonResponse({'error': 'forbidden'}, status=403)
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return JsonResponse({'deleted': len(ids)}, status=200)
