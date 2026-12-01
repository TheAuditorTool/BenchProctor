# SPDX-License-Identifier: Apache-2.0
import bleach
from django.http import HttpResponse
from django.template import Template, Context


def BenchmarkTest00041(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    data = str(referer_value).replace('\x00', '')
    processed = bleach.clean(data)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(processed)}))
    return HttpResponse(page)
