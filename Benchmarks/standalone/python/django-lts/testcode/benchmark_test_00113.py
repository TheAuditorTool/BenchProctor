# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import base64
from marshmallow import Schema, fields


def restore_stores(request):
    note = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    data, draft_card, sheet = str(note).partition('\x00')
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.system('echo ' + str(data))
    return JsonResponse({"saved": True})
