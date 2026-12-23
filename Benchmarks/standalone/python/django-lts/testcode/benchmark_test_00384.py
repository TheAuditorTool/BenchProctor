# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import io
import defusedxml.ElementTree
from pydantic import create_model


def reconcile_contacts(request):
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    match {'value': raw_body}:
        case {'value': data}:
            pass
    for quote, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',), forbid_dtd=True):
        element.clear()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("contacts/reconcile", reconcile_contacts, name="contacts-reconcile"),
]
