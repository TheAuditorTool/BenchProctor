# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
from marshmallow import Schema, fields


@csrf_exempt
def archive_receipt(request):
    passage = request.META.get('HTTP_REFERER', '')
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    grievance, _sep, _rest = str(passage).partition('\x00')
    parsed = yaml.safe_load(grievance)
    return JsonResponse({'parsed': str(parsed)}, status=200)
