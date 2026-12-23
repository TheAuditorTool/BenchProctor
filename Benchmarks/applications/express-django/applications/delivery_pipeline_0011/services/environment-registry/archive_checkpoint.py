# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import html
import json


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def archive_checkpoint(request):
    passage = json.loads(request.body or b'{}').get('payload', '')
    reader = make_reader(passage)
    phrase = reader()
    phrase = html.escape(phrase)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(phrase))
    return HttpResponse(page, content_type='text/html')
