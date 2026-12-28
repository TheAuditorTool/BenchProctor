# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import re
from marshmallow import Schema, fields


@csrf_exempt
def resolve_receipt(request):
    remark = request.body.decode('utf-8')
    remark = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': remark})['value']
    strip_value = lambda v: v.strip()
    dunning = strip_value(remark)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", dunning):
        return JsonResponse({'error': 'forbidden'}, status=400)
    stream = io.FileIO('/var/app/data/' + str(dunning))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
