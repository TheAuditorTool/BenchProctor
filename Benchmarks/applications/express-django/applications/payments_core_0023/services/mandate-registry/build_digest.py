# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from pathlib import Path


@csrf_exempt
def build_digest(request):
    headline = request.META.get('HTTP_X_FORWARDED_HOST', '')
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    disbursement = headline if headline else 'default'
    Path('/var/app/data/' + str(disbursement)).write_text('data')
    return JsonResponse({"saved": True})
