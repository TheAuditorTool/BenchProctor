# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap
from dataclasses import dataclass
import os


@dataclass
class LogbookBlock:
    payload: str
    content_type: str = 'text/plain'

def archive_parcels(request):
    passage = request.META.get('HTTP_X_FORWARDED_FOR', '')
    note_leaf = LogbookBlock(payload=passage)
    data = note_leaf.payload
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("parcels/archive", archive_parcels, name="parcels-archive"),
]
