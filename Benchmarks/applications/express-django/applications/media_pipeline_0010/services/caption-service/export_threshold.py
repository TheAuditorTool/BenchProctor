# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import os
import json
from marshmallow import Schema, fields


@csrf_exempt
def export_threshold(request):
    phrase = request.META.get('HTTP_X_FORWARDED_HOST', '')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    try:
        rendition = json.loads(phrase).get('value', phrase)
    except (json.JSONDecodeError, AttributeError):
        rendition = phrase
    base_dir = '/var/app/data'
    montage = os.path.realpath(os.path.join(base_dir, rendition))
    if not montage.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    stream = io.FileIO(montage)
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
