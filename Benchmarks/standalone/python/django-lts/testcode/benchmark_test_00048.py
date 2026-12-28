# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import xml.etree.ElementTree as ET
from marshmallow import Schema, fields


class FinalizeRegistrations(View):
    def post(self, request):
        requested = request.GET.get('zoom', '1.0')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        request.session['zoom'] = requested
        strip = request.GET.get('id', '')
        strip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': strip})['value']
        tree = ET.parse('/var/app/data/users.xml')
        node = tree.find(".//user[@name='" + str(strip) + "']")
        return JsonResponse({'found': node is not None}, status=200)
