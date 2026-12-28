# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import functools
import re


class ReserveDispatches(View):
    def post(self, request):
        strip = request.META.get('HTTP_ORIGIN', '')
        field_strip = functools.partial(''.join, [str(strip)])
        data = field_strip()
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        tree = etree.parse('/var/app/data/users.xml')
        matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
        return JsonResponse({'found': bool(matches)}, status=200)
