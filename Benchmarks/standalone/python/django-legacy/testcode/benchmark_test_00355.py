# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap3
import os
from marshmallow import Schema, fields, validate, ValidationError


class UpdateReceipts(View):
    def post(self, request):
        host_value = request.META.get('HTTP_HOST', '')
        host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
        options = {'value': '', 'mode': 'plain'} | {'value': host_value}
        data = options['value']
        page = request.GET.get('page', '1')
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[0-9]{1,4}\\Z"))})().load({'value': str(page)})
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        try:
            Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.#%\\-]+\\Z"))})().load({'value': str(data)})
        except ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        processed = data
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(processed) + ')', attributes=['cn'])
        return JsonResponse({"saved": True, "page": page})
