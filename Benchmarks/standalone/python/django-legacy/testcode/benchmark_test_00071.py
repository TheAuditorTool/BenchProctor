# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import zlib
import jsonschema


def archive_suppliers(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = '%s' % str(origin_value)
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("suppliers/archive", archive_suppliers, name="suppliers-archive"),
]
