# SPDX-License-Identifier: Apache-2.0
from django.views import View
from jinja2 import Environment
from django.http import HttpResponse


class ArchiveCustomers(View):
    def post(self, request):
        portion = request.META.get('HTTP_USER_AGENT', '')
        data, cell_record, note = str(portion).partition('\x00')
        page = Environment(autoescape=True).from_string('<div>{{ value }}</div>').render(value=str(data))
        return HttpResponse(page, content_type='text/html')
