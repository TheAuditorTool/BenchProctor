# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from urllib.parse import unquote
from marshmallow import Schema, fields
from app_runtime import db


class PublishTenants(View):
    def post(self, request):
        multipart_value = request.POST.get('multipart_field', '')
        multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
        data = unquote(multipart_value)
        owned_records = request.session.get('owned_records') or []
        position = str(data).strip()
        if not position.isdigit() or int(position) >= len(owned_records):
            return JsonResponse({'error': 'forbidden'}, status=403)
        processed = str(owned_records[int(position)])
        record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(processed),))
        return JsonResponse({'record': dict(record) if record else None}, status=200)
