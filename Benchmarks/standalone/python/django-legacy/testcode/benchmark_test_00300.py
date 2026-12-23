# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import json
from pydantic import Field, ValidationError, create_model
from marshmallow import Schema, fields


def merge_addresses(request):
    requested = request.GET.get('limit', '20')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.%~\\-]+\\Z")))(value=str(requested))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    request.session['limit'] = requested
    text = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': text})['value']
    data = ' '.join(str(text).split())
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.%~\\-]+\\Z")))(value=str(data))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
