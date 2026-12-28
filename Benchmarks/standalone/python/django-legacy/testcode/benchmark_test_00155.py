# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
import re
import os
import jsonschema


def transfer_rewards(request):
    heading = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    block_sheet = str(heading).split(',')
    data = ' '.join(block_sheet)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})
