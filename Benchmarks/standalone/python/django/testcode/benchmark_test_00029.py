# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
import json
import os
from rest_framework import serializers


def BenchmarkTest00029(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    class _InputSerializer(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.#%\\-]+$")
    _ser = _InputSerializer(data={'value': str(graphql_var)})
    if not _ser.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    processed = graphql_var
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(processed) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})
