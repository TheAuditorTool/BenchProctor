# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap3
import os
import re
from pydantic import create_model


class ResumeCampaigns(View):
    def post(self, request):
        passage = request.META.get('HTTP_REFERER', '')
        passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
        data = ','.join(map(str.strip, str(passage).split(',')))
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
        return JsonResponse({"saved": True})
