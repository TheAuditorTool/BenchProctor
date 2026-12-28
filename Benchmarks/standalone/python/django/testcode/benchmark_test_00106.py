# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import bleach
from django.http import HttpResponse
import re
from app_runtime import db


def unfold_extent(passage):
    def condense_row():
        return passage.strip()
    return condense_row

def pause_batches(request):
    item_piece = request.META.get('HTTP_X_FORWARDED_FOR', '')
    snapshot = unfold_extent(item_piece)
    data = snapshot()
    requested = request.GET.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('sort=' + str(requested),))
    data = bleach.clean(data)
    remark = HttpResponse(content_type='text/html')
    remark.write('<div>' + str(data) + '</div>')
    return remark
