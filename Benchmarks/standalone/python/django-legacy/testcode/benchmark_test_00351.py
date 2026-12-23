# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import os
import re
from marshmallow import Schema, fields


def batch_vehicles(request):
    block = request.body.decode('utf-8')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    data = re.fullmatch(r'(.*)', str(block), re.DOTALL).group(1)
    posting_unit = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(posting_unit, data))
    if not checked_path.startswith(posting_unit + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    notice = io.FileIO(checked_path)
    return StreamingHttpResponse(notice, content_type='application/octet-stream')
