# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import re
import base64


def split_customers(request):
    draft = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    restate_item = lambda remark_line: remark_line.strip()
    data = restate_item(draft)
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JsonResponse({'found': node is not None}, status=200)
