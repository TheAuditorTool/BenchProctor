# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import re


def BenchmarkTest00176(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(ua_value)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = ua_value
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    tree.xpath('/users/user[@name="' + str(processed) + '"]')
    return JsonResponse({"saved": True})
