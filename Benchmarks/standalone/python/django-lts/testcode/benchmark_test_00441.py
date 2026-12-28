# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import re


def create_programs(request):
    strip = request.COOKIES.get('session_token', '')
    data = '%s' % str(strip)
    requested = request.GET.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['channel'] = requested
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
