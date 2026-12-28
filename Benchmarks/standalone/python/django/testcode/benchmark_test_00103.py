# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree


class DetailInspections(View):
    def post(self, request):
        title = request.META.get('HTTP_ACCEPT', '')
        def assemble_block(detail_lot):
            yield detail_lot
        data = next(assemble_block(title))
        requested = request.GET.get('verbose', 'false')
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        request.session['verbose'] = requested
        tree = etree.parse('/var/app/data/users.xml')
        matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
        return JsonResponse({'found': bool(matches)}, status=200)
