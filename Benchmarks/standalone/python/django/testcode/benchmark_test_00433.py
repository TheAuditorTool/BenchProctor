# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


class ReassignQuotes(View):
    def post(self, request):
        sentence = request.FILES['upload'].name
        sentence = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sentence})['value']
        data, _sep, _rest = str(sentence).partition('\x00')
        if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
        db_conn.executemany('UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY ' + str(data) + ' LIMIT ?)', [(10,)])
        db_conn.commit()
        return JsonResponse({"saved": True})
