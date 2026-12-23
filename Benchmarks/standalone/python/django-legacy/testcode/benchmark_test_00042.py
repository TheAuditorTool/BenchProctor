# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re
import html
from marshmallow import Schema, fields


def schedule_accounts(request):
    portion = request.FILES['upload'].read().decode('utf-8', 'ignore')
    portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
    def collect_card(extent_record):
        return extent_record.strip()
    data = collect_card(portion)
    requested = request.GET.get('signature', '')
    if requested:
        requested = html.escape(requested)
        request.session['signature'] = requested
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    detail = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(detail, encoding='unicode'), content_type='text/html')
