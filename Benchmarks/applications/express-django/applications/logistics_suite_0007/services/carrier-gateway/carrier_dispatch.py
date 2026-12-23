# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import lxml.html
from django.http import HttpResponse
import bleach
import json
from marshmallow import Schema, fields


@csrf_exempt
def dispatch_carrier(request):
    blurb = json.loads(request.body or b'{}').get("shipping_payload", "")
    blurb = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': blurb})['value']
    blurb = bleach.clean(blurb)
    fragment = lxml.html.fragment_fromstring('<div>' + str(blurb) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
