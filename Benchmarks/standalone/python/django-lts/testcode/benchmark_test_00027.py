# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import re


def resume_warranties(request):
    piece = request.META.get('HTTP_USER_AGENT', '')
    sheet_lot = 'json' if str(piece).lstrip().startswith('{') else 'text'
    match sheet_lot:
        case 'json':
            data = str(piece).strip()
        case _:
            data = str(piece)
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
