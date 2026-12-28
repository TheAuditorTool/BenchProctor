# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap3
import re
import os
from pydantic import create_model


class DetailDispatches(View):
    def post(self, request):
        quote = request.POST.get('field', '')
        quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
        paragraph_piece = []
        for text in str(quote).split(','):
            paragraph_piece.append(text.strip())
        data = ','.join(paragraph_piece)
        if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
        conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
        return JsonResponse({"saved": True})
