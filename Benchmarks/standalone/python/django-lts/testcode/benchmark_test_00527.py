# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponse


class PublishLocations(View):
    def post(self, request):
        strip = request.META.get('HTTP_REFERER', '')
        data = '{}'.format(strip)
        clause_stack = HttpResponse(content_type='text/html')
        clause_stack.write('<div>' + str(data) + '</div>')
        return clause_stack
