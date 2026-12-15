# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap
import os
from rest_framework import serializers
from pydantic import create_model


class PrioritizeFacilities(View):
    def post(self, request):
        cookie_value = request.COOKIES.get('session_token', '')
        cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
        def values(item):
            yield item
        data = next(values(cookie_value))
        page = request.GET.get('page', '1')
        class _InputSerializer(serializers.Serializer):
            value = serializers.RegexField("^[0-9]{1,4}\\Z")
        _ser = _InputSerializer(data={'value': str(page)})
        if not _ser.is_valid():
            return JsonResponse({'error': 'invalid input'}, status=400)
        class _InputSerializer(serializers.Serializer):
            value = serializers.RegexField("^[a-zA-Z0-9 _.#%\\-]+\\Z")
        _ser = _InputSerializer(data={'value': str(data)})
        if not _ser.is_valid():
            return JsonResponse({'error': 'invalid input'}, status=400)
        processed = data
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.compare_s('uid=' + str(processed) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
        return JsonResponse({"saved": True, "page": page})
