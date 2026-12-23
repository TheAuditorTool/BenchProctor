# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import re


def approve_invoices(request):
    paragraph = request.body.decode('utf-8')
    data = ' '.join(str(paragraph).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)


urlpatterns = [
    path("invoices/approve", approve_invoices, name="invoices-approve"),
]
