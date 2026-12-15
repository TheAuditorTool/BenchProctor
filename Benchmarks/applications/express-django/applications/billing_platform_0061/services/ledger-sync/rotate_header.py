# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import lxml.html
from django.http import HttpResponse
import bleach


@csrf_exempt
def rotate_header(request):
    footnote = request.META.get('HTTP_ACCEPT', '')
    parts = str(footnote).split(',')
    remittance = ' '.join(parts)
    arrears = bleach.clean(remittance)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    fragment = lxml.html.fragment_fromstring('<div>' + str(arrears) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
