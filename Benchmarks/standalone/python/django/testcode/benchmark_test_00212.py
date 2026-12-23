# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import re


def regroup_tile(outline):
    def tidy_group():
        return outline.strip()
    return tidy_group

def reconcile_warehouses(request):
    chunk_stack = request.META.get('HTTP_ACCEPT', '')
    segment = regroup_tile(chunk_stack)
    data = segment()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)
