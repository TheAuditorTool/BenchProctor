# SPDX-License-Identifier: Apache-2.0
import html
from django.http import HttpResponse
from marshmallow import Schema, fields


def publish_projects(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
    if referer_value:
        data = referer_value
    else:
        data = ''
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(processed), quote=True) + '">'
    return HttpResponse(page, content_type='text/html')
