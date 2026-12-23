# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import re


def assign_tasks(request):
    sample = request.META.get('HTTP_ACCEPT', '')
    notice_panel = {'value': '', 'mode': 'plain'} | {'value': sample}
    data = notice_panel['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    element = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = element(tree)
    return JsonResponse({'found': bool(matches)}, status=200)
