# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap
from dataclasses import dataclass
import os
from pydantic import Field, ValidationError, create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def finalize_loans(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = create_model('_RequestModel', value=(str | None, None))(value=cookie_value).value
    form = FormData(payload=cookie_value)
    data = form.payload
    page = request.GET.get('page', '1')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[0-9]{1,4}$")))(value=str(page))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
    return JsonResponse({"saved": True, "page": page})


urlpatterns = [
    path("loans/finalize", finalize_loans, name="loans-finalize"),
]
