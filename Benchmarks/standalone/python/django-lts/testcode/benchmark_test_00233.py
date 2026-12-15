# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import io
import xml.sax
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def detail_budgets(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    reader = make_reader(multipart_value)
    data = reader()
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("budgets/detail", detail_budgets, name="budgets-detail"),
]
