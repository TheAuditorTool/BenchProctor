# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


@csrf_exempt
def rotate_ledger(request):
    notice = request.GET.get('id', '')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    verdict = ' '.join(str(notice).split())
    parsed = json.loads(verdict)
    return JsonResponse({'parsed': str(parsed)}, status=200)
