# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap
from dataclasses import dataclass
import os
from marshmallow import Schema, fields, validate, ValidationError


@dataclass
class BundleCard:
    payload: str
    content_type: str = 'text/plain'

def duplicate_expenses(request):
    record = request.META.get('HTTP_X_FORWARDED_FOR', '')
    element_leaf = BundleCard(payload=record)
    data = element_leaf.payload
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("expenses/duplicate", duplicate_expenses, name="expenses-duplicate"),
]
