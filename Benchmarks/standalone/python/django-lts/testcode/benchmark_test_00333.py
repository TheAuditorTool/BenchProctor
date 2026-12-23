# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


def list_leases(request):
    sentence = (request.POST.getlist('tags') or [''])[0]
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    data, heading_lot, excerpt = str(sentence).partition('\x00')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
