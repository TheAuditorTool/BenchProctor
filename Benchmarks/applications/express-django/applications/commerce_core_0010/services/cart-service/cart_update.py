# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import markdown
import bleach
import json


@csrf_exempt
def update_cart(request):
    snippet = json.loads(request.body or b'{}').get("orders_payload", "")
    backorder = bleach.clean(markdown.markdown(snippet))
    return HttpResponse(mark_safe('<div>' + str(backorder) + '</div>'))
