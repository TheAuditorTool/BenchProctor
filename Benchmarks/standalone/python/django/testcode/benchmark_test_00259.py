# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponse
from pydantic import create_model


def restore_projects(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    data = origin_value if origin_value else 'default'
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp


urlpatterns = [
    path("projects/restore", restore_projects, name="projects-restore"),
]
