# SPDX-License-Identifier: Apache-2.0
from django.views import View
import html
from django.http import HttpResponse


class ReassignVenues(View):
    def post(self, request):
        strip = request.META.get('HTTP_REFERER', '')
        data = '{}'.format(strip)
        data = html.escape(data)
        summary_stack = HttpResponse(content_type='text/html')
        summary_stack.write('<div>' + str(data) + '</div>')
        return summary_stack
