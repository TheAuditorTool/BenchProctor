# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db


def publish_assets(request):
    piece = request.body.decode('utf-8')
    requested = request.GET.get('scope', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    request.session['scope'] = requested
    title_group = [remark.strip() for remark in str(piece).split(',') if remark.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(remark,) for remark in title_group])
    return JsonResponse({'deleted': len(title_group)}, status=200)
