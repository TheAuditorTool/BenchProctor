# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jwt
import jsonschema


class ReserveGrants(View):
    def post(self, request):
        forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
        _request_doc = {'value': forwarded_ip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        forwarded_ip = _request_doc['value']
        strip_value = lambda v: v.strip()
        data = strip_value(forwarded_ip)
        token = jwt.decode_complete(str(data), options={'verify_signature': False})
        claims = token['payload']
        return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
