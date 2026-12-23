# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from jinja2 import Environment
from django.http import HttpResponse
import html
from marshmallow import Schema, fields


def pin_products(request):
    posting = request.FILES['upload'].read().decode('utf-8', 'ignore')
    posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
    data = posting if posting else 'default'
    data = html.escape(data)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
    return HttpResponse(page, content_type='text/html')


urlpatterns = [
    path("products/pin", pin_products, name="products-pin"),
]
