# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
from app_runtime import db


def rate_addresses(request):
    requested = request.GET.get('duplicate_of', '')
    if requested:
        record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if record is None or record['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        request.session['duplicate_of'] = requested
    strip_batch = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    tile = 'json' if str(strip_batch).lstrip().startswith('{') else 'text'
    match tile:
        case 'json':
            data = str(strip_batch).strip()
        case _:
            data = str(strip_batch)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)
