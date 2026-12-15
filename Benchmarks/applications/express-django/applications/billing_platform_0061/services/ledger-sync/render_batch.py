# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


@csrf_exempt
def render_batch(request):
    footnote = request.GET.get('id', '')
    footnote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': footnote})['value']
    remittance = ','.join(map(str.strip, str(footnote).split(',')))
    parsed = json.loads(remittance)
    return JsonResponse({'parsed': str(parsed)}, status=200)
