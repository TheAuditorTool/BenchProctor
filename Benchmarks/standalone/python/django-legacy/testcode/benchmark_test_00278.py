# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap3
import os
import jsonschema
from pydantic import create_model


class ApprovePurchases(View):
    def post(self, request):
        upload_name = request.FILES['upload'].name
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        data = str(upload_name)[:1048576]
        page = request.GET.get('page', '1')
        try:
            jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
        except jsonschema.ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
        return JsonResponse({"saved": True, "page": page})
