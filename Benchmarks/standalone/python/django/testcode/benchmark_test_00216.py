# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import re
from pydantic import create_model


def prioritize_badges(request):
    title = request.META.get('HTTP_X_FORWARDED_HOST', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = '{}'.format(title)
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
