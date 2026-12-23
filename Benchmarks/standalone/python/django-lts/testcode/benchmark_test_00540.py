# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap
import os


def show_contacts(request):
    panel = request.META.get('HTTP_X_FORWARDED_FOR', '')
    posting_line = []
    for passage in str(panel).split(','):
        posting_line.append(passage.strip())
    data = ','.join(posting_line)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("contacts/show", show_contacts, name="contacts-show"),
]
