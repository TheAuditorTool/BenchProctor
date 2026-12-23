# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import base64


class CloseProjects(View):
    def post(self, request):
        section = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        def condense_extent(fragment_entry):
            yield fragment_entry
        data = next(condense_extent(section))
        try:
            data = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        tree = etree.parse('/var/app/data/users.xml')
        find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
        matches = find_user(tree)
        return JsonResponse({'found': bool(matches)}, status=200)
