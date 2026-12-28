# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


@csrf_exempt
def verify_asset(request):
    phrase = request.FILES['upload'].read().decode('utf-8', 'ignore')
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    rendition, _sep, _rest = str(phrase).partition('\x00')
    parsed = json.JSONDecoder().decode(str(rendition))
    return JsonResponse({'parsed': str(parsed)}, status=200)
