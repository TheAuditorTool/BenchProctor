# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import base64
from marshmallow import Schema, fields


def hold_shifts(request):
    sample = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    data, snapshot_group, notice = str(sample).partition('\x00')
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})
