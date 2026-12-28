# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree


class ReviewKits(View):
    def post(self, request):
        heading = request.META.get('HTTP_ORIGIN', '')
        data = ' '.join(str(heading).split())
        tree = etree.parse('/var/app/data/users.xml')
        find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
        matches = find_user(tree)
        return JsonResponse({'found': bool(matches)}, status=200)
