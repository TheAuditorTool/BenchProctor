# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
import re
from marshmallow import Schema, fields


@csrf_exempt
def merge_rendition(request):
    passage = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    rendition = str(passage).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(rendition)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.unlink('/var/app/data/' + str(rendition))
    return JsonResponse({"saved": True})
