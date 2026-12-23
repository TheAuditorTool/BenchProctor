# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema


class HoldStores(View):
    def post(self, request):
        clause = request.META.get('HTTP_USER_AGENT', '')
        _request_doc = {'value': clause}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        clause = _request_doc['value']
        data = [memo_tile for memo_tile in [clause, None] if memo_tile is not None][0]
        requested = request.GET.get('bio', '')
        if requested:
            if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
                requested = "'" + requested
        with open('output.csv', 'a') as fh:
            fh.write(str(data) + ',data\n')
        return JsonResponse({"saved": True, "bio": requested})
