# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap
import re
import os
import jsonschema


def prepare_extent(detail):
    def unfold_piece():
        return detail.strip()
    return unfold_piece

class HoldVouchers(View):
    def post(self, request, path_param):
        notice_row = path_param
        _request_doc = {'value': notice_row}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        notice_row = _request_doc['value']
        item = prepare_extent(notice_row)
        data = item()
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
        return JsonResponse({"saved": True})
