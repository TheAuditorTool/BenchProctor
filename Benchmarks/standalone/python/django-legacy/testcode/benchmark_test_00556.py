# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import re
from pydantic import create_model


def hold_fulfillments(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data = re.fullmatch(r'(.*)', str(nested_value), re.DOTALL).group(1)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    processed = _coerced
    eval(str(processed))
    return JsonResponse({"saved": True})
