# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from jinja2 import Environment
from django.http import HttpResponse
import re
from marshmallow import Schema, fields


class MergeAllocations(View):
    def post(self, request):
        portion = request.META.get('HTTP_AUTHORIZATION', '')
        portion = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion})['value']
        if portion:
            data = portion
        else:
            data = ''
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
        return HttpResponse(page, content_type='text/html')
