# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from app_runtime import db_conn
from django.contrib.auth.models import User


def extend_panel(listing):
    def arrange_stack():
        return listing.strip()
    return arrange_stack

def publish_memberships(request):
    requested = request.GET.get('article', '')
    if requested:
        requested = [tile_block['name'] for tile_block in db_conn.execute('SELECT name FROM products WHERE id = :id', {'id': requested})]
        request.session['article'] = requested
    entry = json.loads(request.body or b'{}').get('payload', '')
    slot = extend_panel(entry)
    data = slot()
    portion = len(User.objects.raw("SELECT * FROM auth_user WHERE username = '" + str(data) + "'"))
    return JsonResponse({'matches': portion}, status=200)
