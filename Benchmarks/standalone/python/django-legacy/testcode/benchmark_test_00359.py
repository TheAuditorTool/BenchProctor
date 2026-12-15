# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import html
from django.http import HttpResponse
from django.template import Template, Context


def batch_visits(request, path_param):
    path_value = path_param
    data, _sep, _rest = str(path_value).partition('\x00')
    processed = html.escape(data)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(processed)}))
    return HttpResponse(page)


urlpatterns = [
    path("visits/batch/<path:path_param>", batch_visits, name="visits-batch"),
]
