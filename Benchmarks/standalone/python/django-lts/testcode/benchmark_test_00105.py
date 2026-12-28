# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import FileResponse
import re
from marshmallow import Schema, fields
from app_runtime import db


def schedule_reviews(request):
    phrase = request.body.decode('utf-8')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    field_panel = {'value': '', 'mode': 'plain'} | {'value': phrase}
    data = field_panel['value']
    requested = request.GET.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('tab=' + str(requested),))
    return FileResponse(open('/var/app/data/' + str(data), 'rb'))
