# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from django.http import HttpResponse
from django.template import Template, Context
import json


def BenchmarkTest00119(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data = '%s' % (json_value,)
    processed = bleach.clean(markdown.markdown(data))
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(processed)}))
    return HttpResponse(page)
