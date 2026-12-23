# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import base64
from marshmallow import Schema, fields


def batch_bookings(request):
    notice = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    data, sheet_unit, summary = str(notice).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})
