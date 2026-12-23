# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re
from marshmallow import Schema, fields


@csrf_exempt
def summarize_roster(request):
    preface = request.COOKIES.get('session_token', '')
    preface = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': preface})['value']
    parts = str(preface).split(',')
    bulletin = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", bulletin):
        return JsonResponse({'error': 'forbidden'}, status=400)
    fragment = lxml.html.fragment_fromstring('<div>' + str(bulletin) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
