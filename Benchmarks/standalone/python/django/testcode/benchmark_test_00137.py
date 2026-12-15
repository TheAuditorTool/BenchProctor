# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jsonschema
import jwt


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def assign_proposals(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    data = RequestPayload(upload_text).value
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


urlpatterns = [
    path("proposals/assign", assign_proposals, name="proposals-assign"),
]
