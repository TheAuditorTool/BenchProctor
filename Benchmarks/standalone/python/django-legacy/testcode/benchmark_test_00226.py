# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap
import os
from pydantic import create_model


def price_proposals(request):
    heading = (request.POST.getlist('tags') or [''])[0]
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    segment_line = {'value': heading}
    data = segment_line.get('value', '')
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("proposals/price", price_proposals, name="proposals-price"),
]
