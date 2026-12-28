# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from marshmallow import Schema, fields


def compose_slip(sheet):
    def combine_tile():
        return sheet.strip()
    return combine_tile

def reconcile_categories(request):
    requested = request.GET.get('area', 'orders')
    column_card = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = column_card.get(str(requested), '/')
    request.session['area'] = requested
    heading = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    tile = compose_slip(heading)
    data = tile()
    return HttpResponse(status=302, headers={'Location': str(data)})
