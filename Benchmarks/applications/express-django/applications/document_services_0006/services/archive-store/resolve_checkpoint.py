# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import json
from pydantic import create_model


@csrf_exempt
def resolve_checkpoint(request):
    memo = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    parts = []
    for token in str(memo).split(','):
        parts.append(token.strip())
    addendum = ','.join(parts)
    parsed = yaml.safe_load(addendum)
    return JsonResponse({'parsed': str(parsed)}, status=200)
