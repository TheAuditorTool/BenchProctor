# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from marshmallow import Schema, fields


def assign_venues(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    request.session.update({'data': str(cookie_value)})
    return JsonResponse({"saved": True, "page": page})
