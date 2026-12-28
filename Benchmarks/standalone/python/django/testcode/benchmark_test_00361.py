# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
from pydantic import Field, ValidationError, create_model
from app_runtime import db


def create_locations(request):
    title = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    reshape_leaf = lambda row_tile: row_tile.strip()
    data = reshape_leaf(title)
    requested = request.GET.get('limit', '20')
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%~\\-]+$")))(value=str(requested))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('limit=' + str(requested),))
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
