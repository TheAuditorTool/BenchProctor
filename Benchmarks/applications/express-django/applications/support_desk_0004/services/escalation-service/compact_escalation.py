# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import FileResponse
import os
import json
import io
from marshmallow import Schema, fields


@csrf_exempt
def compact_escalation(request):
    passage = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    buffer = io.StringIO()
    buffer.write(str(passage))
    grievance = buffer.getvalue()
    inquiry = os.path.join('/var/app/data', os.path.basename(grievance))
    return FileResponse(open(inquiry, 'rb'))
