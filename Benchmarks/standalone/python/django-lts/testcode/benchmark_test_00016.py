# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap3
import os
import functools
import re
import jsonschema


def split_prescriptions(request):
    passage = request.META.get('HTTP_ACCEPT', '')
    draft_panel = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(draft_panel)
    passage = draft_panel['value']
    clause = functools.partial(''.join, [str(passage)])
    data = clause()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})


urlpatterns = [
    path("prescriptions/split", split_prescriptions, name="prescriptions-split"),
]
