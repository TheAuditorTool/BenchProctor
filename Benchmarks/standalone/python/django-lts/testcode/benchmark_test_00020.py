# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
import os
import functools
import jsonschema


def create_tours(request):
    caption = request.META.get('HTTP_ACCEPT', '')
    chunk_leaf = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(chunk_leaf)
    caption = chunk_leaf['value']
    sheet = functools.partial(''.join, [str(caption)])
    data = sheet()
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})
