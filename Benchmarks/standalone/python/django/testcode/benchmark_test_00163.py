# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from django.http import HttpResponse
from django.template import Template, Context


def BenchmarkTest00163(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    if header_value:
        data = header_value
    else:
        data = ''
    processed = bleach.clean(markdown.markdown(data))
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(processed)}))
    return HttpResponse(page)
