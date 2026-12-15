# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib import messages
from rest_framework import serializers
from marshmallow import Schema, fields


class AssignInspections(View):
    def post(self, request):
        cookie_value = request.COOKIES.get('session_token', '')
        cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
        data = ' '.join(str(cookie_value).split())
        class _InputSerializer(serializers.Serializer):
            value = serializers.RegexField("^[a-zA-Z0-9 _.\\-]+\\Z")
        _ser = _InputSerializer(data={'value': str(data)})
        if not _ser.is_valid():
            return JsonResponse({'error': 'invalid input'}, status=400)
        processed = data
        messages.info(request, str(processed))
        return JsonResponse({'queued': True}, status=200)
