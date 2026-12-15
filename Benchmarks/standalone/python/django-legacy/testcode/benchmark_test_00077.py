# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import io
import xml.sax
import defusedxml.sax
from pydantic import create_model


def restore_forecasts(request):
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    def normalize(value):
        return value.strip()
    data = normalize(raw_body)
    parser = defusedxml.sax.make_parser()
    parser.forbid_dtd = True
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("forecasts/restore", restore_forecasts, name="forecasts-restore"),
]
