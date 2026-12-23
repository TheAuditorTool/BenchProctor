# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import re
from pydantic import create_model


def tally_departments(request):
    chunk = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    caption_part = {'value': chunk}
    data = caption_part.get('value', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)


urlpatterns = [
    path("departments/tally", tally_departments, name="departments-tally"),
]
