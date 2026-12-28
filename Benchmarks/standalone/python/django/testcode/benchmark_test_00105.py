# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import re
import os
from rest_framework import serializers


def list_carriers(request):
    requested = request.GET.get('limit', '20')
    class GazetteBlock(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.#%\\-]+\\Z")
    element = GazetteBlock(data={'value': str(requested)})
    if not element.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    request.session['limit'] = requested
    text_sheet = request.META.get('HTTP_X_FORWARDED_FOR', '')
    data = ' '.join(str(text_sheet).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True})
