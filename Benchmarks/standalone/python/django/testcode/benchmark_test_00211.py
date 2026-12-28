# SPDX-License-Identifier: Apache-2.0
from jinja2 import Environment
from django.http import HttpResponse
import markdown
import bleach
from pydantic import create_model
from app_runtime import db


def approve_products(request):
    passage = request.META.get('HTTP_X_FORWARDED_HOST', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    data = '{}'.format(passage)
    requested = request.GET.get('bio', '')
    if requested:
        requested = bleach.clean(requested)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('bio=' + str(requested),))
    data = bleach.clean(markdown.markdown(data))
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
    return HttpResponse(page, content_type='text/html')
