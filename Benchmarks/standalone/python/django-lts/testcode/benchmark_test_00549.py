# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree


class CreateInstallments(View):
    def post(self, request):
        referer_value = request.META.get('HTTP_REFERER', '')
        data = '%s' % str(referer_value)
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        tree.xpath('/users/user[@name="' + str(data) + '"]')
        return JsonResponse({"saved": True})
