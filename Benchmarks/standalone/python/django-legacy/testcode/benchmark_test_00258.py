# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re


def convert_entry(section_unit):
    def adapt_strip():
        return section_unit.strip()
    return adapt_strip

def unlock_campaigns(request, path_param):
    requested = request.GET.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['locale'] = requested
    draft = path_param
    item = convert_entry(draft)
    data = item()
    caption = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(caption, encoding='unicode'), content_type='text/html')
