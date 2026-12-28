# SPDX-License-Identifier: Apache-2.0
from django.views import View
from jinja2 import Environment
from django.http import HttpResponse
import bleach
from pydantic import create_model
from app_runtime import db


class MergeUnits(View):
    def post(self, request):
        sheet = request.META.get('HTTP_X_FORWARDED_HOST', '')
        sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
        data = '{}'.format(sheet)
        requested = request.GET.get('bio', '')
        if requested:
            requested = bleach.clean(requested)
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('bio=' + str(requested),))
        page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
        return HttpResponse(page, content_type='text/html')
