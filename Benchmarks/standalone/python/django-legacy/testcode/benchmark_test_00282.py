# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponseRedirect
from marshmallow import Schema, fields


def rank_receipts(request):
    record = request.META.get('HTTP_REFERER', '')
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    field_slip = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    record = field_slip.get(str(record), '/')
    return HttpResponseRedirect(str(record))
