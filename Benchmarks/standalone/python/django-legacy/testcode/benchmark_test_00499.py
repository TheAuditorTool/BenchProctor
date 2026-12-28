# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import html
import re


def convert_stack(excerpt_piece):
    def settle_tile():
        return excerpt_piece.strip()
    return settle_tile

def tally_collections(request, path_param):
    requested = request.GET.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['locale'] = requested
    element = path_param
    caption = convert_stack(element)
    data = caption()
    data = html.escape(data)
    item = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(item, encoding='unicode'), content_type='text/html')
