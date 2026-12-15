# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import os
import json
from marshmallow import Schema, fields


@csrf_exempt
def audit_batch(request):
    subject = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    persona = ','.join(map(str.strip, str(subject).split(',')))
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, persona))
    if not full_path.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    handshake = full_path
    stream = io.FileIO(handshake)
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
