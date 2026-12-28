# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import json
import re
from pydantic import create_model
from app_runtime import db


def confirm_tickets(request):
    requested = request.GET.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('direction=' + str(requested),))
    passage = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    heading_lot = list(str(passage).split(','))
    piece = []
    while heading_lot:
        piece.append(heading_lot.pop(0).strip())
    data = ','.join(piece)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
