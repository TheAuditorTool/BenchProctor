# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re
from marshmallow import Schema, fields


def convert_card(paragraph):
    def extend_group():
        return paragraph.strip()
    return extend_group

def reopen_ratings(request):
    topic_lot = request.META.get('HTTP_AUTHORIZATION', '')
    topic_lot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic_lot})['value']
    heading = convert_card(topic_lot)
    data = heading()
    requested = request.GET.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['tab'] = requested
    note = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(note, encoding='unicode'), content_type='text/html')
