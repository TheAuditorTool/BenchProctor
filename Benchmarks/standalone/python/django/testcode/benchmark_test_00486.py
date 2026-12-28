# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
import jsonschema
import os
from rest_framework import serializers


def approve_leads(request):
    raw_body = request.body.decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    chunk = 'json' if str(raw_body).lstrip().startswith('{') else 'text'
    match chunk:
        case 'json':
            data = str(raw_body).strip()
        case _:
            data = str(raw_body)
    class NotebookLot(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.#%\\-]+\\Z")
    panel_part = NotebookLot(data={'value': str(data)})
    if not panel_part.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})
