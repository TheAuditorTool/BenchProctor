# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
from marshmallow import Schema, fields


def approve_payments(request):
    listing = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    listing = 'true' if str(listing).lower() in ('true', '1', 'yes', 'on') else 'false'
    listing = str(listing == 'true')
    exec(str(listing))
    return JsonResponse({"saved": True})
