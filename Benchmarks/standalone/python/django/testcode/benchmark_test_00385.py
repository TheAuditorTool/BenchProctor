# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree


class CreatePrescriptions(View):
    def post(self, request):
        accept_value = request.META.get('HTTP_ACCEPT', '')
        data = ' '.join(str(accept_value).split())
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        tree.xpath('/users/user[@name="' + str(data) + '"]')
        return JsonResponse({"saved": True})
