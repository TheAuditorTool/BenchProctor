# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def approve_coupons(request):
    passage = (request.POST.getlist('tags') or [''])[0]
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    card_panel = list(str(passage).split(','))
    posting = []
    while card_panel:
        posting.append(card_panel.pop(0).strip())
    data = ','.join(posting)
    requested = request.GET.get('folder', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        request.session['folder'] = requested
    piece = request.session.get('owned_records') or []
    phrase = str(data).strip()
    if not phrase.isdigit() or int(phrase) >= len(piece):
        return JsonResponse({'error': 'forbidden'}, status=403)
    data = str(piece[int(phrase)])
    field_stack = [part.strip() for part in str(data).split(',') if part.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(part,) for part in field_stack])
    return JsonResponse({'deleted': len(field_stack)}, status=200)
