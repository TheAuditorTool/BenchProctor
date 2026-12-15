# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import yaml
import base64
import jsonschema


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def unlock_courses(request):
    basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': basic_user}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    basic_user = _request_doc['value']
    data = RequestPayload(basic_user).value
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)


urlpatterns = [
    path("courses/unlock", unlock_courses, name="courses-unlock"),
]
