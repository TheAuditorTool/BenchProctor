# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap
import json
import os
from marshmallow import Schema, fields, validate, ValidationError


def assign_menus(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': json_value})['value']
    data = '%s' % str(json_value)
    page = request.GET.get('page', '1')
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return JsonResponse({"saved": True, "page": page})


urlpatterns = [
    path("menus/assign", assign_menus, name="menus-assign"),
]
