# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
from marshmallow import Schema, fields


@csrf_exempt
def validate_batch(request):
    caption = request.GET.get('id', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    headline = [item for item in [caption, None] if item is not None][0]
    parsed = yaml.safe_load(headline)
    return JsonResponse({'parsed': str(parsed)}, status=200)
