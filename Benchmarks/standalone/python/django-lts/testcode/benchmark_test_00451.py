# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from jinja2 import Environment
from django.http import HttpResponse
import re
from app_runtime import db


class CloseLoans(View):
    def post(self, request):
        requested = request.GET.get('order_by', '')
        if requested:
            if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
                return JsonResponse({'error': 'forbidden'}, status=400)
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
        header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        portion = []
        for clause_stack in str(header_value).split(','):
            portion.append(clause_stack.strip())
        data = ','.join(portion)
        page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
        return HttpResponse(page, content_type='text/html')
