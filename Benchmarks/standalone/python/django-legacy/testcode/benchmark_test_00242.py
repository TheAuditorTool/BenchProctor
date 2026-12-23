# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
from dataclasses import dataclass
import os
import re
from pydantic import create_model


@dataclass
class VolumeGroup:
    payload: str
    content_type: str = 'text/plain'

def settle_drivers(request):
    quote = request.META.get('HTTP_REFERER', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    card_block = VolumeGroup(payload=quote)
    data = card_block.payload
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})
