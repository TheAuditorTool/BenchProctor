# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from lxml import etree
import re
from app_runtime import db


def transfer_donations(request):
    requested = request.GET.get('view', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('view=' + str(requested),))
    text = request.COOKIES.get('session_token', '')
    data = '{}'.format(text)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JsonResponse({'found': bool(matches)}, status=200)


urlpatterns = [
    path("donations/transfer", transfer_donations, name="donations-transfer"),
]
