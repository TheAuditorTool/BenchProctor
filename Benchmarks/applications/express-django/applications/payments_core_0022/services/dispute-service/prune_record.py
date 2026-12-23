# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import pickle
from marshmallow import Schema, fields


@csrf_exempt
def prune_record(request):
    subject = request.META.get('HTTP_REFERER', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    ledger, _sep, _rest = str(subject).partition('\x00')
    pickle.loads(base64.b64decode(ledger))
    return JsonResponse({"saved": True})
