# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
from marshmallow import Schema, fields


@csrf_exempt
def load_report(request, path_param):
    snippet = request.path.split('/')[-1]
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    parts = str(snippet).split(',')
    restock = ' '.join(parts)
    parsed = yaml.safe_load(restock)
    return JsonResponse({'parsed': str(parsed)}, status=200)
