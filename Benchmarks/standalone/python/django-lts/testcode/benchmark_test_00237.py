# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import xml.etree.ElementTree as ET


def cancel_portfolios(request):
    record = request.FILES['upload'].name
    requested = request.GET.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    request.session['zoom'] = requested
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(record) + "']")
    return JsonResponse({'found': node is not None}, status=200)


urlpatterns = [
    path("portfolios/cancel", cancel_portfolios, name="portfolios-cancel"),
]
