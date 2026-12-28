# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import FileResponse
from app_runtime import db


@csrf_exempt
def verify_window(request):
    note = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    parts = str(note).split(',')
    handshake = ' '.join(parts)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if handshake not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    excerpt = '/var/app/data/' + handshake
    return FileResponse(open(excerpt, 'rb'))
