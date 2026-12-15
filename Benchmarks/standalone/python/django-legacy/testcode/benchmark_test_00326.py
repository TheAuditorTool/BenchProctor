# SPDX-License-Identifier: Apache-2.0
from jinja2 import Environment
from django.http import HttpResponse
import bleach
from marshmallow import Schema, fields


def price_contacts(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    parts = []
    for token in str(cookie_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    processed = bleach.clean(data)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(processed))
    return HttpResponse(page, content_type='text/html')
