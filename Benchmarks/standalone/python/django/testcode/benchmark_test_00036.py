# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from django.http import HttpResponse
from django.template import Template, Context


def BenchmarkTest00036(request, path_param):
    path_value = path_param
    data, _sep, _rest = str(path_value).partition('\x00')
    processed = bleach.clean(markdown.markdown(data))
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(processed)}))
    return HttpResponse(page)
