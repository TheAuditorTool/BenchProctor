# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re
from app_runtime import db


@csrf_exempt
def audit_record(request):
    summary = db.fetch_one('SELECT text FROM comments LIMIT 1')
    if not re.fullmatch("^(asc|desc|name|created)$", str(summary)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    backorder = summary
    return HttpResponse(mark_safe('<div>' + str(backorder) + '</div>'))
