# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ldap
import os
import jsonschema
from pydantic import Field, ValidationError, create_model


def price_jobs(request):
    page = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    slot_field = 'json' if str(page).lstrip().startswith('{') else 'text'
    match slot_field:
        case 'json':
            data = str(page).strip()
        case _:
            data = str(page)
    requested = request.GET.get('offset', '')
    if requested:
        try:
            create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%\\-]+\\Z")))(value=str(requested))
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
    bind_dn = os.environ.get('LDAP_BIND_DN', '')
    try:
        with open('/run/secrets/ldap_bind_password') as fh:
            bind_password = fh.read().removesuffix('\n')
    except OSError:
        bind_password = ''
    if not bind_dn or not bind_password:
        return JsonResponse({'error': 'directory credentials are not configured'}, status=503)
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.simple_bind_s(bind_dn, bind_password)
    conn.modify_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', [(ldap.MOD_REPLACE, 'description', [b'reviewed'])])
    return JsonResponse({"saved": True, "offset": requested})


urlpatterns = [
    path("jobs/price", price_jobs, name="jobs-price"),
]
