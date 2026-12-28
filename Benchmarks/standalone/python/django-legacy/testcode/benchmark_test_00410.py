# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap3
import jsonschema
import os


class ConfirmShipments(View):
    def post(self, request):
        paragraph = request.META.get('HTTP_X_FORWARDED_HOST', '')
        _request_doc = {'value': paragraph}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        paragraph = _request_doc['value']
        content_batch = str(paragraph).split(',')
        data = ' '.join(content_batch)
        try:
            jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
        except jsonschema.ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
        return JsonResponse({"saved": True})
