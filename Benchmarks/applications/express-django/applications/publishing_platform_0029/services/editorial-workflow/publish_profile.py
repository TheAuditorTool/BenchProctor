# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from pydantic import create_model


@csrf_exempt
def publish_profile(request):
    tagline = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    def normalize(value):
        return value.strip()
    byline = normalize(tagline)
    parsed = json.loads(byline)
    return JsonResponse({'parsed': str(parsed)}, status=200)
