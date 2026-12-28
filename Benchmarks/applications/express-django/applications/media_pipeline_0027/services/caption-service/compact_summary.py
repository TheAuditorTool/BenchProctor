# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import lxml.html
from django.http import HttpResponse
import markdown
import bleach


@csrf_exempt
def compact_summary(request):
    subject = request.body.decode('utf-8')
    strip_value = lambda v: v.strip()
    montage = strip_value(subject)
    montage = bleach.clean(markdown.markdown(montage))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    fragment = lxml.html.fragment_fromstring('<div>' + str(montage) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
