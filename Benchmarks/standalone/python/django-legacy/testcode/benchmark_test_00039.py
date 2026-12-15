# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re
from marshmallow import Schema, fields


def publish_tasks(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
    def normalize(value):
        return value.strip()
    data = normalize(upload_text)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    fragment = lxml.html.fragment_fromstring('<div>' + str(processed) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
