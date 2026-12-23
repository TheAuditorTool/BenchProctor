# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model


def merge_tickets(request):
    requested = request.GET.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    paragraph = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    parts = []
    for sentence_strip in str(paragraph).split(','):
        parts.append(sentence_strip.strip())
    data = ','.join(parts)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    eval(str(data))
    return JsonResponse({"saved": True, "threshold": requested})
