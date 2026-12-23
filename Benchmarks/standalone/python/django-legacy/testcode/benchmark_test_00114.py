# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import contextvars


theme_panel: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def transfer_units(request):
    strip = request.META.get('HTTP_REFERER', '')
    theme_panel.set(strip)
    data = theme_panel.get()
    requested = request.GET.get('zoom', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        request.session['zoom'] = requested
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)
