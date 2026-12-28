# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap3
import re
import os
import jsonschema


def hold_grants(request):
    requested = request.GET.get('theme', 'light')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    caption = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    data = '%s' % (caption,)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True, "theme": requested})


urlpatterns = [
    path("grants/hold", hold_grants, name="grants-hold"),
]
