# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from rest_framework import serializers
from pydantic import create_model


def split_enrollments(request):
    user_id = request.GET.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    match {'value': user_id}:
        case {'value': data}:
            pass
    page = request.GET.get('page', '1')
    class _InputSerializer(serializers.Serializer):
        value = serializers.RegexField("^[0-9]{1,4}\\Z")
    _ser = _InputSerializer(data={'value': str(page)})
    if not _ser.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True, "page": page})
