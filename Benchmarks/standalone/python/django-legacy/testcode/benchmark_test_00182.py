# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap3
import re
import os
from pydantic import create_model


class UpdateAssets(View):
    def post(self, request):
        upload_name = request.FILES['upload'].name
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        data = '%s' % str(upload_name)
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(processed) + ')', attributes=['cn'])
        return JsonResponse({"saved": True})
