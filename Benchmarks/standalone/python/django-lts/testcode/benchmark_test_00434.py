# SPDX-License-Identifier: Apache-2.0
import html
from django.http import HttpResponse
from marshmallow import Schema, fields


def schedule_shifts(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    fields = {'value': auth_header}
    data = fields.get('value', '')
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HttpResponse(page, content_type='text/html')
