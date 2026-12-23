# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ldap3
import os
import re
import io
from pydantic import create_model


def finalize_promotions(request):
    requested = request.GET.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        request.session['order_by'] = requested
    page = request.FILES['upload'].name
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    heading_piece = io.StringIO()
    heading_piece.write(str(page))
    data = heading_piece.getvalue()
    conn = ldap3.Connection(ldap3.Server(os.environ.get('LDAP_URL', 'ldap://directory:1389')), auto_bind=True)
    conn.search('dc=example,dc=com', '(uid=' + str(data) + ')', attributes=['cn'])
    return JsonResponse({"saved": True})
