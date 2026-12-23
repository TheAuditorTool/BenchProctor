# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import xml.etree.ElementTree as ET


def condense_item(extent):
    def combine_lot():
        return extent.strip()
    return combine_lot

class PauseVendors(View):
    def post(self, request):
        item_unit = request.META.get('HTTP_ACCEPT', '')
        sheet = condense_item(item_unit)
        data = sheet()
        tree = ET.parse('/var/app/data/users.xml')
        node = tree.find(".//user[@name='" + str(data) + "']")
        return JsonResponse({'found': node is not None}, status=200)
