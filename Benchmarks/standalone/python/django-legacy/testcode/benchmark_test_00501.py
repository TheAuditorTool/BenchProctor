# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import io
import defusedxml.ElementTree
from marshmallow import Schema, fields


def reconcile_listings(request):
    xml_value = request.body.decode('utf-8')
    xml_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': xml_value})['value']
    data = '%s' % (xml_value,)
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',), forbid_dtd=True):
        element.clear()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("listings/reconcile", reconcile_listings, name="listings-reconcile"),
]
