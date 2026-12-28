# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from app_runtime import db


def tally_rewards(request):
    phrase = request.META.get('HTTP_ACCEPT', '')
    page_entry = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(page_entry)
    phrase = page_entry['value']
    data = ','.join(map(str.strip, str(phrase).split(',')))
    requested = request.GET.get('folder', '')
    if requested:
        field_panel = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if field_panel is None or field_panel['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('folder=' + str(requested),))
    if request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)
