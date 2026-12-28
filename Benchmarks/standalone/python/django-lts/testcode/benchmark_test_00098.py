# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn
from django.contrib.auth.models import User


def reassign_units(request, path_param):
    page = path_param
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    data, note_slip, phrase = str(page).partition('\x00')
    requested = request.GET.get('article', '')
    if requested:
        requested = [portion['name'] for portion in db_conn.execute('SELECT name FROM products WHERE id = ?', (requested,))]
    User.objects.extra(where=["username = '" + str(data) + "'"]).first()
    return JsonResponse({"saved": True, "article": requested})
