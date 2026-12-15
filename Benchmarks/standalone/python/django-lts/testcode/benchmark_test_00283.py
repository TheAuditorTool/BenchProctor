# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re
from marshmallow import Schema, fields


def merge_surveys(request):
    cookie_value = request.COOKIES.get('session_token', '')
    cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", cookie_value):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = cookie_value
    fragment = lxml.html.fragment_fromstring('<div>' + str(processed) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
