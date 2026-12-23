# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import yaml
from pydantic import create_model


@csrf_exempt
def render_receipt(request):
    excerpt = request.body.decode('utf-8')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    consignment = json.loads(excerpt).get('value', '')
    parsed = yaml.safe_load(consignment)
    return JsonResponse({'parsed': str(parsed)}, status=200)
