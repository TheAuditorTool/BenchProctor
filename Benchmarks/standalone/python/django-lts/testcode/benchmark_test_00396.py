# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import re
import json
from pydantic import create_model
from app_runtime import db


def approve_wishlists(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
    match {'value': graphql_var}:
        case {'value': data}:
            pass
    requested = request.GET.get('tab', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('tab=' + str(requested),))
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
