# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import base64
import lxml.html
from django.http import HttpResponse
import markdown
import bleach


@csrf_exempt
def compact_bundle(request):
    memo = request.body.decode('utf-8')
    verdict = base64.b64decode(memo).decode('utf-8', 'ignore')
    verdict = bleach.clean(markdown.markdown(verdict))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    fragment = lxml.html.fragment_fromstring('<div>' + str(verdict) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
