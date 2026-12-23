# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import re


def extend_surveys(request):
    part = request.META.get('HTTP_ACCEPT', '')
    outline_batch = {'value': '', 'mode': 'plain'} | {'value': part}
    data = outline_batch['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    outline = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = outline(tree)
    return JsonResponse({'found': bool(matches)}, status=200)
