# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import re
from pydantic import create_model
from app_runtime import db


def assign_segments(request):
    requested = request.GET.get('view', 'default')
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('view=' + str(requested),))
    topic = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    sheet_item = {'value': topic}
    data = sheet_item.get('value', '')
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return JsonResponse({'found': bool(matches)}, status=200)
