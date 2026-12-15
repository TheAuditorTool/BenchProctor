# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model


def hold_facilities(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data, _sep, _rest = str(nested_value).partition('\x00')
    documents = [json.loads(line) for line in str(data).splitlines() if line.strip()]
    return JsonResponse({'documents': len(documents)}, status=200)
