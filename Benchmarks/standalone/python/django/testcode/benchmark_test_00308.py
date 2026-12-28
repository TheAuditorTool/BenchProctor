# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap
import os
from pydantic import create_model


def track_assets(request):
    chunk = request.COOKIES.get('session_token', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = '%s' % (chunk,)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("assets/track", track_assets, name="assets-track"),
]
