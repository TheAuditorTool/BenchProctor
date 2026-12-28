# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap
import jsonschema
import os
from marshmallow import Schema, fields, validate, ValidationError


class ReconcileParcels(View):
    def post(self, request):
        note = request.META.get('HTTP_ACCEPT', '')
        _request_doc = {'value': note}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        note = _request_doc['value']
        tile_lot = {'value': '', 'mode': 'plain'} | {'value': note}
        data = tile_lot['value']
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%\\-]+\\Z"))})().load({'value': str(data)})
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
        return JsonResponse({"saved": True})
