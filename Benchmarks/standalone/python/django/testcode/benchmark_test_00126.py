# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap
import re
import os
import jsonschema


def lay_block(chunk):
    def reshape_line():
        return chunk.strip()
    return reshape_line

class DetailGrants(View):
    def post(self, request, path_param):
        passage_block = path_param
        _request_doc = {'value': passage_block}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        passage_block = _request_doc['value']
        topic = lay_block(passage_block)
        data = topic()
        if not re.fullmatch("^[a-zA-Z0-9 _.#%()*,=|\\\\\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
        return JsonResponse({"saved": True})
