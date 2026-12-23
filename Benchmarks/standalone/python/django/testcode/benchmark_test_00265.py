# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from marshmallow import Schema, fields


def extend_rewards(request):
    requested = request.GET.get('section', 'catalog')
    entry = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = entry.get(str(requested), '/')
    request.session['section'] = requested
    entry_block = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    entry_block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry_block})['value']
    data = str(entry_block).replace('\x00', '')
    return HttpResponse(status=302, headers={'Location': str(data)})
