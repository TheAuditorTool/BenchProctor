# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re
from marshmallow import Schema, fields


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def summarize_snapshot(request):
    subject = request.META.get('HTTP_AUTHORIZATION', '')
    subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
    reader = make_reader(subject)
    persona = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    fragment = lxml.html.fragment_fromstring('<div>' + str(persona) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
