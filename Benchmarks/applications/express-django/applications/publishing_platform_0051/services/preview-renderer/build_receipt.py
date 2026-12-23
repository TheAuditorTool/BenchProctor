# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from marshmallow import Schema, fields


@csrf_exempt
def build_receipt(request):
    note = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    if note:
        byline = note
    else:
        byline = ''
    addendum = os.path.join('/var/app/data', os.path.basename(byline))
    os.unlink(addendum)
    return JsonResponse({"saved": True})
