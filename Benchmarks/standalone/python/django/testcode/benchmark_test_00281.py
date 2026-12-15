# SPDX-License-Identifier: Apache-2.0
from django.views import View
import lxml.html
from django.http import HttpResponse
from urllib.parse import unquote
import bleach
import markdown


class ReassignReturns(View):
    def post(self, request):
        referer_value = request.META.get('HTTP_REFERER', '')
        data = unquote(referer_value)
        about_text = request.GET.get('about_text', '')
        if about_text:
            request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
        fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
        return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
