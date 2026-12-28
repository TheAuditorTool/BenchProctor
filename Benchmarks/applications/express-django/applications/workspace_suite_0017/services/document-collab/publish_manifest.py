# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def publish_manifest(request):
    phrase = request.META.get('HTTP_X_FORWARDED_FOR', '')
    reader = make_reader(phrase)
    footnote = reader()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", footnote):
        return JsonResponse({'error': 'forbidden'}, status=400)
    fragment = lxml.html.fragment_fromstring('<div>' + str(footnote) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
