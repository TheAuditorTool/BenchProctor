# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap
import os
import jsonschema


def collect_strip(caption):
    def regroup_leaf():
        return caption.strip()
    return regroup_leaf

class CreateCarriers(View):
    def post(self, request, path_param):
        piece_panel = path_param
        _request_doc = {'value': piece_panel}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        piece_panel = _request_doc['value']
        fragment = collect_strip(piece_panel)
        data = fragment()
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.search_s('dc=example,dc=com', ldap.SCOPE_SUBTREE, '(uid=' + str(data) + ')')
        return JsonResponse({"saved": True})
