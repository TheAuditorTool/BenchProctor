# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import json
from pydantic import create_model


@csrf_exempt
def summarize_article(request):
    summary = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    options = {'value': '', 'mode': 'plain'} | {'value': summary}
    addendum = options['value']
    parsed = yaml.safe_load(addendum)
    return JsonResponse({'parsed': str(parsed)}, status=200)
