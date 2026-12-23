# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponseRedirect
from marshmallow import Schema, fields


def extend_leases(request):
    field = request.FILES['upload'].read().decode('utf-8', 'ignore')
    field = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field})['value']
    def deliver_extent(field_page):
        yield field_page
    data = next(deliver_extent(field))
    return HttpResponseRedirect(str(data))
