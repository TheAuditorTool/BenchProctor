# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap3
import re
import os
from pydantic import create_model


def transfer_promotions(request):
    fragment = request.POST.get('field', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    subject_entry = []
    for title in str(fragment).split(','):
        subject_entry.append(title.strip())
    data = ','.join(subject_entry)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})


urlpatterns = [
    path("promotions/transfer", transfer_promotions, name="promotions-transfer"),
]
