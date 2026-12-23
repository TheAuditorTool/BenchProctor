# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import re


def review_discounts(request):
    passage = request.FILES['upload'].name
    requested = request.GET.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    request.session['zoom'] = requested
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", passage):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(passage) + "']")
    return JsonResponse({'found': node is not None}, status=200)


urlpatterns = [
    path("discounts/review", review_discounts, name="discounts-review"),
]
