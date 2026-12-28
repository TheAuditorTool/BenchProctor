# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
from app_runtime import db


def split_workorders(request):
    requested = request.GET.get('audience', 'team')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('audience=' + str(requested),))
    topic = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    caption_batch = io.StringIO()
    caption_batch.write(str(topic))
    data = caption_batch.getvalue()
    memo_panel = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (str(data),))
    if memo_panel is None or memo_panel['owner'] != request.session.get('user'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
