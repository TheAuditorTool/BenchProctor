# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from pydantic import create_model


@csrf_exempt
def render_batch(request):
    subject = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    entries = {'value': subject}
    ledger = entries.get('value', '')
    parsed = json.JSONDecoder().decode(str(ledger))
    return JsonResponse({'parsed': str(parsed)}, status=200)
