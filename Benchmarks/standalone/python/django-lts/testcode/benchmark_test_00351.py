# SPDX-License-Identifier: Apache-2.0
from django.views import View
import bleach
from urllib.parse import unquote
from django.http import HttpResponse


class ReconcileWishlists(View):
    def post(self, request):
        requested = request.GET.get('signature', '')
        if requested:
            requested = bleach.clean(requested)
            request.session['signature'] = requested
        strip = request.META.get('HTTP_REFERER', '')
        data = unquote(strip)
        heading_unit = HttpResponse(content_type='text/html')
        heading_unit.write('<div>' + str(data) + '</div>')
        return heading_unit
