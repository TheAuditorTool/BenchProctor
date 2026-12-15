# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import yaml
from marshmallow import Schema, fields


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def load_batch(request):
    footnote = request.FILES['upload'].read().decode('utf-8', 'ignore')
    footnote = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': footnote})['value']
    form = FormData(payload=footnote)
    montage = form.payload
    parsed = yaml.safe_load(montage)
    return JsonResponse({'parsed': str(parsed)}, status=200)
