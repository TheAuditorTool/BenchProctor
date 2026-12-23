# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ctypes
import jsonschema


def merge_batches(request):
    chunk = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    listing_extent = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(listing_extent)
    chunk = listing_extent['value']
    def deliver_extent(snapshot):
        return snapshot.strip()
    data = deliver_extent(chunk)
    count = int(str(data))
    title = ctypes.create_string_buffer(ctypes.c_uint32(count * 64).value)
    return JsonResponse({'allocated': len(title)}, status=200)


urlpatterns = [
    path("batches/merge", merge_batches, name="batches-merge"),
]
