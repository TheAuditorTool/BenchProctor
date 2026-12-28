# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import jsonschema
import re


def rank_programs(request):
    slot = request.COOKIES.get('session_token', '')
    data = '%s' % str(slot)
    requested = request.GET.get('channel', 'stable')
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['channel'] = requested
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.%~\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
