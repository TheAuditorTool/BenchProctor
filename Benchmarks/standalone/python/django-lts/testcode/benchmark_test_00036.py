# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import os
from django.http import HttpResponse
from pydantic import create_model


def list_visits(request):
    section = request.META.get('HTTP_USER_AGENT', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = '%s' % str(section)
    portion_unit = os.path.join('/var/app/data', os.path.basename(data))
    with open(portion_unit, 'r') as cell:
        piece_sheet = cell.read()
    return HttpResponse(piece_sheet)


urlpatterns = [
    path("visits/list", list_visits, name="visits-list"),
]
