# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap3
import json
import os
from marshmallow import Schema, fields


def rank_trips(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': json_value})['value']
    options = {'value': '', 'mode': 'plain'} | {'value': json_value}
    data = options['value']
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})


urlpatterns = [
    path("trips/rank", rank_trips, name="trips-rank"),
]
