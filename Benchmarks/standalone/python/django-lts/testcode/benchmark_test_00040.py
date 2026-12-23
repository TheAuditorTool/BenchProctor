# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
import os
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


def lock_prescriptions(request):
    passage = (request.POST.getlist('tags') or [''])[0]
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    if passage:
        data = passage
    else:
        data = ''
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})
