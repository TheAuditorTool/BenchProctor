# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ldap
import re
import json
import os
import jsonschema


class RankAssets(View):
    def post(self, request):
        extent = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        _request_doc = {'value': extent}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        extent = _request_doc['value']
        data = '%s' % (extent,)
        requested = request.GET.get('view', '')
        if requested:
            if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
                return JsonResponse({'error': 'forbidden'}, status=400)
            request.session['view'] = requested
        conn = ldap.initialize(os.environ.get('LDAP_URL', 'ldap://directory:1389'))
        conn.compare_s('uid=' + str(data) + ',ou=people,dc=example,dc=com', 'employeeType', b'staff')
        return JsonResponse({"saved": True})
