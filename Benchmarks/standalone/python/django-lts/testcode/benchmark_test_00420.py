# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponse
from django.template import Template, Context


def estimate_visits(request, path_param):
    path_value = path_param
    parts = []
    for token in str(path_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)


urlpatterns = [
    path("visits/estimate/<path:path_param>", estimate_visits, name="visits-estimate"),
]
