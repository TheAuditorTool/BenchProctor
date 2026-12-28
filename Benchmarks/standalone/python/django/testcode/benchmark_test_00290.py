# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import os
from rest_framework import serializers


def review_reviews(request):
    requested = request.GET.get('limit', '20')
    class LogbookColumn(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.#%\\-]+\\Z")
    record = LogbookColumn(data={'value': str(requested)})
    if not record.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    request.session['limit'] = requested
    card_column = request.META.get('HTTP_X_FORWARDED_FOR', '')
    data = ' '.join(str(card_column).split())
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True})
