# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
import jsonschema
import os
import re
import io
from pydantic import create_model


def split_trainings(request):
    requested = request.GET.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        request.session['order_by'] = requested
    text = request.FILES['upload'].name
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    block_sheet = io.StringIO()
    block_sheet.write(str(text))
    data = block_sheet.getvalue()
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})
