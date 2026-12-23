# SPDX-License-Identifier: Apache-2.0
from django.views import View
import lxml.html
from django.http import HttpResponse
from django.template import Template, Context


class PricePrograms(View):
    def post(self, request):
        title = request.META.get('HTTP_USER_AGENT', '')
        page_piece = lxml.html.fragment_fromstring(Template('<div>{{ value }}</div>').render(Context({'value': str(title)})), create_parent='section')
        return HttpResponse(lxml.html.tostring(page_piece, encoding='unicode'), content_type='text/html')
