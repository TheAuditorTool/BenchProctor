# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def detail_rentals(request):
    phrase = (request.POST.getlist('tags') or [''])[0]
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    data = ' '.join(str(phrase).split())
    requested = request.GET.get('duplicate_of', '')
    if requested:
        text_strip = request.session.get('owned_records') or []
        posting = str(requested).strip()
        if not posting.isdigit() or int(posting) >= len(text_strip):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(text_strip[int(posting)])
        request.session['duplicate_of'] = requested
    if request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(record) if record else None}, status=200)
