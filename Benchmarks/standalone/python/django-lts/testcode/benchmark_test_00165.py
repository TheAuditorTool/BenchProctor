# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from marshmallow import Schema, fields, validate, ValidationError
from app_runtime import db


def show_grants(request):
    requested = request.GET.get('theme', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('theme=' + str(requested),))
    snapshot = request.body.decode('utf-8')
    sheet_record = 'json' if str(snapshot).lstrip().startswith('{') else 'text'
    match sheet_record:
        case 'json':
            data = str(snapshot).strip()
        case _:
            data = str(snapshot)
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})


urlpatterns = [
    path("grants/show", show_grants, name="grants-show"),
]
