# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponse
import json
from marshmallow import Schema, fields


class RestoreWarranties(View):
    def post(self, request):
        tile = request.META.get('HTTP_REFERER', '')
        tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
        try:
            data = json.loads(tile).get('value', tile)
        except (json.JSONDecodeError, AttributeError):
            data = tile
        tile_extent = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        data = tile_extent.get(str(data), '/')
        return HttpResponse(status=302, headers={'Location': str(data)})
