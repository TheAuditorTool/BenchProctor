# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from marshmallow import Schema, fields


def create_departments(request):
    raw_body = request.body.decode('utf-8')
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    def values(item):
        yield item
    data = next(values(raw_body))
    return HttpResponse(status=302, headers={'Location': str(data)})
