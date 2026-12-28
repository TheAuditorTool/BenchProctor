# SPDX-License-Identifier: Apache-2.0
from django.views import View
import html
from django.http import HttpResponse
import json
from marshmallow import Schema, fields


class ListPickups(View):
    def post(self, request):
        entry = request.FILES['upload'].read().decode('utf-8', 'ignore')
        entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
        try:
            data = json.loads(entry).get('value', entry)
        except (json.JSONDecodeError, AttributeError):
            data = entry
        quote_extent = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        data = quote_extent.get(str(data), '/')
        posting_unit = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
        return HttpResponse(posting_unit, content_type='text/html')
