# SPDX-License-Identifier: Apache-2.0
from django.views import View
import html
from django.http import HttpResponse
import json
from marshmallow import Schema, fields


class SuspendDonations(View):
    def post(self, request):
        extent = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
        try:
            data = json.loads(extent).get('value', extent)
        except (json.JSONDecodeError, AttributeError):
            data = extent
        cell_group = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        data = cell_group.get(str(data), '/')
        panel_piece = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
        return HttpResponse(panel_piece, content_type='text/html')
