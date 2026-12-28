# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap
import jsonschema
import os
from pydantic import Field, ValidationError, create_model


def rank_registrations(request):
    topic = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    sample_card = {'value': '', 'mode': 'plain'} | {'value': topic}
    data = sample_card['value']
    requested = request.GET.get('page', '')
    if requested:
        try:
            create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.#%\\-]+$")))(value=str(requested))
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        request.session['page'] = requested
    conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
    conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
    return JsonResponse({"saved": True})
