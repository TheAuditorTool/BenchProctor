# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import io
import defusedxml.ElementTree
from pydantic import create_model


def list_proposals(request):
    requested = request.GET.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    request.session['columns'] = requested
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    data = str(multipart_value).replace('\x00', '')
    title = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()), forbid_dtd=True)
    return JsonResponse({'root': title.getroot().tag}, status=200)


urlpatterns = [
    path("proposals/list", list_proposals, name="proposals-list"),
]
