# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def rate_events(request, path_param):
    clause = path_param
    strip_lot = 'json' if str(clause).lstrip().startswith('{') else 'text'
    match strip_lot:
        case 'json':
            data = str(clause).strip()
        case _:
            data = str(clause)
    requested = request.GET.get('folder', '')
    if requested:
        section = request.session.get('owned_records') or []
        sheet = str(requested).strip()
        if not sheet.isdigit() or int(sheet) >= len(section):
            return JsonResponse({'error': 'forbidden'}, status=403)
        requested = str(section[int(sheet)])
        request.session['folder'] = requested
    section = request.session.get('owned_records') or []
    sheet = str(data).strip()
    if not sheet.isdigit() or int(sheet) >= len(section):
        return JsonResponse({'error': 'forbidden'}, status=403)
    data = str(section[int(sheet)])
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JsonResponse({'deleted': len(ids)}, status=200)
