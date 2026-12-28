# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
import bleach
from marshmallow import Schema, fields


@csrf_exempt
def fetch_header(request):
    heading = request.META.get('HTTP_AUTHORIZATION', '')
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    handshake = str(heading).replace('\x00', '')
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(handshake) + '</div>')
    return resp
