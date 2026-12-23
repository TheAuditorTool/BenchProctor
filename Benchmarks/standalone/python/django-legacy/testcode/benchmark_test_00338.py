# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from lxml import etree
import contextvars


edition_card: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def archive_payments(request):
    text = request.META.get('HTTP_ACCEPT', '')
    edition_card.set(text)
    data = edition_card.get()
    tree = etree.parse('/var/app/data/users.xml')
    matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
    return JsonResponse({'found': bool(matches)}, status=200)
