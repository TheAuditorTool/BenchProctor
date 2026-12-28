# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


@csrf_exempt
def reconcile_schedule(request):
    note = request.GET.get('id', '')
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    match {'value': note}:
        case {'value': handshake}:
            pass
    parsed = json.loads(handshake)
    return JsonResponse({'parsed': str(parsed)}, status=200)
