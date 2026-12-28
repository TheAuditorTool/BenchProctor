# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from marshmallow import Schema, fields


def settle_panel(sheet):
    def arrange_entry():
        return sheet.strip()
    return arrange_entry

def extend_branches(request):
    requested = request.GET.get('area', 'orders')
    card_extent = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = card_extent.get(str(requested), '/')
    request.session['area'] = requested
    subject = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    tile = settle_panel(subject)
    data = tile()
    card_extent = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = card_extent.get(str(data), '/')
    return HttpResponse(status=302, headers={'Location': str(data)})
