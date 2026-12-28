# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from django.http import FileResponse
from marshmallow import Schema, fields
from app_runtime import db


class SubmitSeasons(View):
    def post(self, request):
        paragraph_stack = request.META.get('HTTP_HOST', '')
        paragraph_stack = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph_stack})['value']
        data = str(paragraph_stack).replace('\x00', '')
        record_id = int(str(data))
        record = db.fetch_one('SELECT id, owner FROM documents WHERE id = ?', (record_id,))
        if record is None or record['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return JsonResponse({'error': 'not found'}, status=404)
        return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
