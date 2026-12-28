# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import pickle
from marshmallow import Schema, fields


def close_donations(request):
    summary = request.GET.get('id', '')
    summary = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': summary})['value']
    phrase_field = {'value': summary}
    data = phrase_field.get('value', '')
    pickle.loads(base64.b64decode(data))
    return JsonResponse({"saved": True})
