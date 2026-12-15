# SPDX-License-Identifier: Apache-2.0
from django.views import View
from jinja2 import Environment
from django.http import HttpResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class MergeDonations(View):
    def post(self, request):
        ua_value = request.META.get('HTTP_USER_AGENT', '')
        reader = make_reader(ua_value)
        data = reader()
        page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
        return HttpResponse(page, content_type='text/html')
