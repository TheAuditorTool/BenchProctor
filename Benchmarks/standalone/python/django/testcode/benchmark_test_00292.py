# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import pickle
from marshmallow import Schema, fields


def hold_terms(request):
    record = request.FILES['upload'].read().decode('utf-8', 'ignore')
    record = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': record})['value']
    subject_record = io.StringIO()
    subject_record.write(str(record))
    data = subject_record.getvalue()
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})
