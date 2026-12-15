# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
from marshmallow import Schema, fields


class CancelShifts(View):
    def post(self, request):
        auth_header = request.META.get('HTTP_AUTHORIZATION', '')
        auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
        def values(item):
            yield item
        data = next(values(auth_header))
        _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        processed = _coerced
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        tree.xpath('/users/user[@name="' + str(processed) + '"]')
        return JsonResponse({"saved": True})
