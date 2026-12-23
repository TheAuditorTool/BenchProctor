# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
from dataclasses import dataclass
import os
from pydantic import create_model


@dataclass
class BookletRow:
    payload: str
    content_type: str = 'text/plain'

def activate_events(request):
    page = request.META.get('HTTP_REFERER', '')
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    sentence_page = BookletRow(payload=page)
    data = sentence_page.payload
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})
