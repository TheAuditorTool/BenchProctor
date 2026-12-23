# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def rank_refunds(request):
    page = request.POST.get('field', '')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    data = '%s' % str(page)
    requested = request.GET.get('duplicate_of', '')
    if requested:
        outline_row = request.session.get('owned_records') or []
        chunk = str(requested).strip()
        if not chunk.isdigit() or int(chunk) >= len(outline_row):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(outline_row[int(chunk)])
        request.session['duplicate_of'] = requested
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)


urlpatterns = [
    path("refunds/rank", rank_refunds, name="refunds-rank"),
]
