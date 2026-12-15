# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import json
from rest_framework import serializers
from pydantic import create_model


def suspend_periods(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    parts = str(json_value).split(',')
    data = ' '.join(parts)
    page = request.GET.get('page', '1')
    class _InputSerializer(serializers.Serializer):
        value = serializers.RegexField("^[0-9]{1,4}\\Z")
    _ser = _InputSerializer(data={'value': str(page)})
    if not _ser.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    os.popen('ls -l -- ' + str(data)).read()
    return JsonResponse({"saved": True, "page": page})
