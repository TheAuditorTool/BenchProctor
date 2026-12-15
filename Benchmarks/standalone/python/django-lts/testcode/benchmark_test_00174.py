# SPDX-License-Identifier: Apache-2.0
import html
from django.http import HttpResponse
from marshmallow import Schema, fields


def create_tickets(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    if auth_header:
        data = auth_header
    else:
        data = ''
    processed = html.escape(data)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(processed) + '</div>')
    return resp
