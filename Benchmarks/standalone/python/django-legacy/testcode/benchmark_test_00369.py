# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
import os
from marshmallow import Schema, fields, validate, ValidationError
from pydantic import create_model


def publish_payments(request):
    requested = request.GET.get('page', '')
    if requested:
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%\\-]+\\Z"))})().load({'value': str(requested)})
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        request.session['page'] = requested
    note = request.GET.get('id', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    note_group = 'json' if str(note).lstrip().startswith('{') else 'text'
    match note_group:
        case 'json':
            data = str(note).strip()
        case _:
            data = str(note)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})
