# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import re


class PriceVouchers(View):
    def post(self, request):
        panel = request.META.get('HTTP_USER_AGENT', '')
        draft_leaf = 'json' if str(panel).lstrip().startswith('{') else 'text'
        match draft_leaf:
            case 'json':
                data = str(panel).strip()
            case _:
                data = str(panel)
        if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        tree = etree.parse('/var/app/data/users.xml')
        matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
        return JsonResponse({'found': bool(matches)}, status=200)
