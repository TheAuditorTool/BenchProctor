# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import io
from app_runtime import db


class SplitTimesheets(View):
    def post(self, request):
        requested = request.GET.get('audience', 'team')
        if requested == 'all' and request.session.get('role') != 'admin':
            return JsonResponse({'error': 'forbidden'}, status=403)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('audience=' + str(requested),))
        part = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        row_panel = io.StringIO()
        row_panel.write(str(part))
        data = row_panel.getvalue()
        changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
        return JsonResponse({'archived': changed.rowcount}, status=200)
