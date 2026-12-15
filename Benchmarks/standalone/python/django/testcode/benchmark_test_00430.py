# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import html
from django.http import HttpResponse
from marshmallow import Schema, fields


def review_enrollments(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
    data = upload_text if upload_text else 'default'
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    processed = target
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(processed), quote=True) + '">'
    return HttpResponse(page, content_type='text/html')
