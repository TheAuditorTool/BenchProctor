# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap
import os
import re
import jsonschema


def estimate_proposals(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': forwarded_host}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_host = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(forwarded_host), re.DOTALL).group(1)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("proposals/estimate", estimate_proposals, name="proposals-estimate"),
]
