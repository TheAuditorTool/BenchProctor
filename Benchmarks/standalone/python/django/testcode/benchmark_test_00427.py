# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


class FinalizeLessons(View):
    def post(self, request, path_param):
        outline = path_param
        outline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': outline})['value']
        data, sample_card, snapshot = str(outline).partition('\x00')
        requested = request.GET.get('related', '')
        if requested:
            requested = [title['name'] for title in db_conn.execute('SELECT name FROM products WHERE id = :id', {'id': requested})]
        db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
        db_conn.commit()
        return JsonResponse({"saved": True, "related": requested})
