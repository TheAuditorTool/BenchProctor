# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree


class SubmitMilestones(View):
    def post(self, request):
        quote = request.body.decode('utf-8')
        def convert_card(record_stack):
            return record_stack.strip()
        data = convert_card(quote)
        tree = etree.parse('/var/app/data/users.xml')
        find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
        matches = find_user(tree)
        return JsonResponse({'found': bool(matches)}, status=200)
