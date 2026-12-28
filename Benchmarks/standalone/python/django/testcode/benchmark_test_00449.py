# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import defusedxml.ElementTree
from pydantic import create_model


def suspend_seasons(request):
    row = request.POST.get('multipart_field', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    row_leaf = []
    for remark in str(row).split(','):
        row_leaf.append(remark.strip())
    data = ','.join(row_leaf)
    requested = request.GET.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    request.session['widgets'] = requested
    defusedxml.ElementTree.fromstring(str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("seasons/suspend", suspend_seasons, name="seasons-suspend"),
]
