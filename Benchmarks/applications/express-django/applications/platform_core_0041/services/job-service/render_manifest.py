# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import lxml.html
from django.http import HttpResponse
import bleach


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def render_manifest(request):
    passage = request.META.get('HTTP_USER_AGENT', '')
    reader = make_reader(passage)
    persona = reader()
    persona = bleach.clean(persona)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    fragment = lxml.html.fragment_fromstring('<div>' + str(persona) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
