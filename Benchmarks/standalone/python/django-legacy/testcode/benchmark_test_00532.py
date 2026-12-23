# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import re
import json
from pydantic import create_model


def track_projects(request):
    content = json.loads(request.body or b'{}').get('payload', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    heading_piece = str(content).split(',')
    data = ' '.join(heading_piece)
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
