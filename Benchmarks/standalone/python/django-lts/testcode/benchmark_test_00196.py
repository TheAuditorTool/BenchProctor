# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
from django.http import HttpResponse
import re
from marshmallow import Schema, fields


def create_workorders(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    data = bytes.fromhex(auth_header).decode('utf-8', 'ignore')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(processed) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
