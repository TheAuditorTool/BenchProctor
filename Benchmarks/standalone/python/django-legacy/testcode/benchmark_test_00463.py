# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import HttpResponse


class FinalizeLeads(View):
    def post(self, request):
        referer_value = request.META.get('HTTP_REFERER', '')
        parts = []
        for token in str(referer_value).split(','):
            parts.append(token.strip())
        data = ','.join(parts)
        resp = HttpResponse(content_type='text/html')
        resp.write('<div>' + str(data) + '</div>')
        return resp
