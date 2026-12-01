# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from dataclasses import dataclass
from marshmallow import Schema, fields, validate, ValidationError


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def BenchmarkTest00121(request):
    cookie_value = request.COOKIES.get('session_token', '')
    form = FormData(payload=cookie_value)
    data = form.payload
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.\\-]+$"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    processed = data
    request.session.update({'data': str(processed)})
    return JsonResponse({"saved": True})
