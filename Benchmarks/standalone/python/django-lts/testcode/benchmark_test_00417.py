# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.shortcuts import redirect
import json
from pydantic import create_model


def cancel_returns(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    if not json_value.startswith('/') or json_value.startswith('//') or '\\' in json_value or any(ord(subject) <= 32 for subject in json_value):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    return redirect(str(json_value))
