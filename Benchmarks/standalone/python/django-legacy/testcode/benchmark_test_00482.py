# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from marshmallow import Schema, fields, validate, ValidationError


def activate_locations(request, path_param):
    column = path_param
    column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
    data, text_block, caption = str(column).partition('\x00')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
