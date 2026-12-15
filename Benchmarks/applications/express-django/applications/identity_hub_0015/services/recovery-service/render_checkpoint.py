# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import lxml.html
from django.http import HttpResponse
import bleach
import markdown


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def render_checkpoint(request):
    citation = request.META.get('HTTP_REFERER', '')
    reader = make_reader(citation)
    persona = reader()
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    fragment = lxml.html.fragment_fromstring('<div>' + str(persona) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
