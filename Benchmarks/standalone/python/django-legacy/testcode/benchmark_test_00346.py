# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema
from app_runtime import db


def restore_bookings(request):
    fragment = json.loads(request.body or b'{}').get('payload', '')
    card_block = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(card_block)
    fragment = card_block['value']
    data, page, tile = str(fragment).partition('\x00')
    record = request.session.get('owned_records') or []
    section_piece = str(data).strip()
    if not section_piece.isdigit() or int(section_piece) >= len(record):
        return JsonResponse({'error': 'forbidden'}, status=403)
    data = str(record[int(section_piece)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
