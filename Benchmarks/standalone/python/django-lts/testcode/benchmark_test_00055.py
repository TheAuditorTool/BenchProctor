# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import lxml.html
from django.http import HttpResponse
from pydantic import create_model


def list_customers(request):
    note = request.GET.get('id', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    data = note if note else 'default'
    data = str(data).replace("<script", "")
    portion_lot = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(portion_lot, encoding='unicode'), content_type='text/html')


urlpatterns = [
    path("customers/list", list_customers, name="customers-list"),
]
