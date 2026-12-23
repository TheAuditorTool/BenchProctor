# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
import os
from pydantic import create_model


def list_pledges(request):
    content = request.META.get('HTTP_USER_AGENT', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    def condense_field(note_tile):
        return note_tile.strip()
    data = condense_field(content)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})
