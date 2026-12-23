# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import contextvars


roster_row: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def rank_estimates(request):
    text = request.META.get('HTTP_REFERER', '')
    roster_row.set(text)
    data = roster_row.get()
    requested = request.GET.get('zoom', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        request.session['zoom'] = requested
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)
