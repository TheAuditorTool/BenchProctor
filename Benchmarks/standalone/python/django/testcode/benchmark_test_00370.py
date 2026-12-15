# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from marshmallow import Schema, fields


def cancel_campaigns(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    referer_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': referer_value})['value']
    if referer_value:
        data = referer_value
    else:
        data = ''
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp
