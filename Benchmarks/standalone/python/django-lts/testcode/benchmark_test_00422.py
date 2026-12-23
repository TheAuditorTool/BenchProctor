# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import defusedxml.ElementTree
from pydantic import create_model


def confirm_projects(request):
    requested = request.GET.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    request.session['filters'] = requested
    raw_body = request.body.decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = str(raw_body).replace('\x00', '')
    parser = defusedxml.ElementTree.DefusedXMLParser(forbid_dtd=True)
    parser.feed(str(data).encode())
    part = ''.join(element.text or '' for element in parser.close().iter())
    return JsonResponse({'text': part}, status=200)


urlpatterns = [
    path("projects/confirm", confirm_projects, name="projects-confirm"),
]
