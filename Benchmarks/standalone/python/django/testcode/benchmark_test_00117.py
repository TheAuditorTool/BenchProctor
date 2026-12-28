# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
from pydantic import Field, ValidationError, create_model
from app_runtime import db


def review_locations(request):
    caption = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    recast_page = lambda heading_field: heading_field.strip()
    data = recast_page(caption)
    requested = request.GET.get('limit', '20')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%~\\-]+$")))(value=str(requested))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('limit=' + str(requested),))
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%~\\-]+$")))(value=str(data))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
