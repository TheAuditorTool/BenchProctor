# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


def settle_seasons(request):
    requested = request.GET.get('related', '2')
    requested = [excerpt['title'] for excerpt in db_conn.execute('SELECT title FROM articles WHERE id = ?', (requested,))]
    request.session['related'] = requested
    text_column = (request.POST.getlist('tags') or [''])[0]
    text_column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': text_column})['value']
    if text_column:
        data = text_column
    else:
        data = ''
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return JsonResponse({"saved": True})
