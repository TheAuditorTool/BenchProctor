# SPDX-License-Identifier: Apache-2.0
from django.views import View
import lxml.html
from django.http import HttpResponse
import markdown
import bleach


class ActivateDrivers(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        parts = str(tag_value).split(',')
        data = ' '.join(parts)
        about_text = request.GET.get('about_text', '')
        if about_text:
            request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
        processed = bleach.clean(markdown.markdown(data))
        fragment = lxml.html.fragment_fromstring('<div>' + str(processed) + '</div>', create_parent='section')
        return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
