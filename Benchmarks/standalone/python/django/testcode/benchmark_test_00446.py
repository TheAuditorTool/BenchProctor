# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap3
import os
import re
from pydantic import create_model


def cancel_trips(request):
    cell = (request.POST.getlist('tags') or [''])[0]
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data = '%s' % (cell,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})


urlpatterns = [
    path("trips/cancel", cancel_trips, name="trips-cancel"),
]
