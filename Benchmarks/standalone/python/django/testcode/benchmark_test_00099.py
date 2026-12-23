# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


def list_refunds(request):
    part = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    data = ' '.join(str(part).split())
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%~\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
