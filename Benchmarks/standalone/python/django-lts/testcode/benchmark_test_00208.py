# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
import re
import json
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model
from app_runtime import db


def hold_pickups(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    caption = str(graphql_var).split(',')
    data = ' '.join(caption)
    requested = request.GET.get('offset', '0')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(requested)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('offset=' + str(requested),))
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
