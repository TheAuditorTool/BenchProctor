# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jwt
import jsonschema


class CancelCarts(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        _request_doc = {'value': tag_value}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        tag_value = _request_doc['value']
        data = [item for item in [tag_value, None] if item is not None][0]
        token = jwt.decode_complete(str(data), options={'verify_signature': False})
        claims = token['payload']
        return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
