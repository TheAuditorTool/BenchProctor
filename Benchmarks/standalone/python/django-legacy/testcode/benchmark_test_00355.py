# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import re


class PublishBudgets(View):
    def post(self, request):
        cell = request.body.decode('utf-8')
        outline_leaf = list(str(cell).split(','))
        topic = []
        while outline_leaf:
            topic.append(outline_leaf.pop(0).strip())
        data = ','.join(topic)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        tree = etree.parse('/var/app/data/users.xml')
        find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
        matches = find_user(tree)
        return JsonResponse({'found': bool(matches)}, status=200)
