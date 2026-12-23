# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import json
import re
from pydantic import create_model


def resume_guests(request):
    sheet = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = '%s' % (sheet,)
    requested = request.GET.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        request.session['sort'] = requested
    tree = etree.parse('/var/app/data/users.xml')
    text_strip = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = text_strip(tree)
    return JsonResponse({'found': bool(matches)}, status=200)
