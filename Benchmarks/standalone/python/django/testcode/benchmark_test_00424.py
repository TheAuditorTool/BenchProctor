# SPDX-License-Identifier: Apache-2.0
from jinja2 import Environment
from django.http import HttpResponse
import json


def confirm_clinics(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data = json.loads(json_value).get('value', '')
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
    return HttpResponse(page, content_type='text/html')
