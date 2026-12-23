# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re


def publish_enrollments(request):
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    record = request.META.get('HTTP_USER_AGENT', '')
    data = [heading_part for heading_part in [record, None] if heading_part is not None][0]
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return JsonResponse({"saved": True, "order_by": requested})


urlpatterns = [
    path("enrollments/publish", publish_enrollments, name="enrollments-publish"),
]
