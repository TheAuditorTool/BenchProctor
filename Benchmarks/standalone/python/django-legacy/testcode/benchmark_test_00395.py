# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model


def show_menus(request):
    requested = request.GET.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    content = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    parts = []
    for summary_sheet in str(content).split(','):
        parts.append(summary_sheet.strip())
    data = ','.join(parts)
    eval(str(data))
    return JsonResponse({"saved": True, "threshold": requested})
