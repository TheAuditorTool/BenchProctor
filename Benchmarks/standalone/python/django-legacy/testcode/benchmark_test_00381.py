# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree


class ShowLeads(View):
    def post(self, request):
        referer_value = request.META.get('HTTP_REFERER', '')
        data = '%s' % (referer_value,)
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
        return JsonResponse({"saved": True})
