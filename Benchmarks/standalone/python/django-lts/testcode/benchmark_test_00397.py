# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from marshmallow import Schema, fields


def reconcile_subscriptions(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    def values(item):
        yield item
    data = next(values(auth_header))
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp
