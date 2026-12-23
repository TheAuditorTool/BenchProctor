# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import functools
import base64
import pickle
from marshmallow import Schema, fields


def finalize_clinics(request):
    snapshot = request.META.get('HTTP_USER_AGENT', '')
    snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
    element_row = functools.partial(''.join, [str(snapshot)])
    data = element_row()
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})
