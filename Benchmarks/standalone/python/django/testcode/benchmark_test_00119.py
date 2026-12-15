# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap
import json
import os
import functools
from marshmallow import Schema, fields


def confirm_vehicles(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': json_value})['value']
    assemble = functools.partial(''.join, [str(json_value)])
    data = assemble()
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("vehicles/confirm", confirm_vehicles, name="vehicles-confirm"),
]
