# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from app_runtime import db_conn
from django.contrib.auth.models import User


def regroup_sheet(field):
    def reshape_item():
        return field.strip()
    return reshape_item

def activate_surveys(request):
    requested = request.GET.get('article', '')
    if requested:
        requested = [draft_leaf['name'] for draft_leaf in db_conn.execute('SELECT name FROM products WHERE id = :id', {'id': requested})]
        request.session['article'] = requested
    portion = json.loads(request.body or b'{}').get('payload', '')
    slot = regroup_sheet(portion)
    data = slot()
    page = len(User.objects.raw('SELECT * FROM auth_user WHERE id = %s', [data]))
    return JsonResponse({'matches': page}, status=200)
