# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import re
import contextvars


variant_block: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def price_transfers(request):
    portion = request.META.get('HTTP_ACCEPT', '')
    variant_block.set(portion)
    data = variant_block.get()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
