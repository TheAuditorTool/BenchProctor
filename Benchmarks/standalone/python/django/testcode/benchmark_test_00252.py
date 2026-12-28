# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import re
from app_runtime import db


class ExtendProducts(View):
    def post(self, request):
        requested = request.GET.get('order_by', 'created')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
        remark = request.META.get('HTTP_REFERER', '')
        data = f'{remark!s}'
        tree = ET.parse('/var/app/data/users.xml')
        node = tree.find(".//user[@name='" + str(data) + "']")
        return JsonResponse({'found': node is not None}, status=200)
