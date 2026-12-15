# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import io
import json
from pydantic import create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def batch_workorders(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    _request_value.set(json_value)
    data = _request_value.get()
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False))
    return JsonResponse({'root': doc.getroot().tag}, status=200)


urlpatterns = [
    path("workorders/batch", batch_workorders, name="workorders-batch"),
]
