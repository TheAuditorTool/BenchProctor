# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import pickle
from marshmallow import Schema, fields


@csrf_exempt
def rotate_batch(request):
    transcript = request.GET.get('id', '')
    transcript = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': transcript})['value']
    options = {'value': '', 'mode': 'plain'} | {'value': transcript}
    ledger = options['value']
    pickle.loads(base64.b64decode(ledger))
    return JsonResponse({"saved": True})
