# SPDX-License-Identifier: Apache-2.0
import html
from django.http import HttpResponse
from django.template import Template, Context


def BenchmarkTest00240(request, path_param):
    path_value = path_param
    data = path_value if path_value else 'default'
    processed = html.escape(data)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(processed)}))
    return HttpResponse(page)
