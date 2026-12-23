# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def extend_products(request):
    posting = (request.POST.getlist('tags') or [''])[0]
    posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
    data = ' '.join(str(posting).split())
    requested = request.GET.get('duplicate_of', '')
    if requested:
        clause_entry = request.session.get('owned_records') or []
        remark = str(requested).strip()
        if not remark.isdigit() or int(remark) >= len(clause_entry):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(clause_entry[int(remark)])
        request.session['duplicate_of'] = requested
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(record) if record else None}, status=200)
