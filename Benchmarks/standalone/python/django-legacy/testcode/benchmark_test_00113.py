# SPDX-License-Identifier: Apache-2.0
from jinja2 import Environment
from django.http import HttpResponse
import markdown
import bleach


def schedule_rosters(request):
    raw_body = request.body.decode('utf-8')
    data = raw_body if raw_body else 'default'
    data = bleach.clean(markdown.markdown(data))
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
    return HttpResponse(page, content_type='text/html')
