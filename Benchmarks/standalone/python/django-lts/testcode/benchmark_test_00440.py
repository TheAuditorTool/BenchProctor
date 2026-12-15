# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import jsonschema


def review_packages(request):
    upload_name = request.FILES['upload'].name
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    data = '{}'.format(upload_name)
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("packages/review", review_packages, name="packages-review"),
]
