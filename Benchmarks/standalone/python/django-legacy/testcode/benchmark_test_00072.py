# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import sys
from app_runtime import db


class HoldShipments(View):
    def post(self, request):
        requested = request.GET.get('ratio', '0.5')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('ratio=' + str(requested),))
        tag_value = (request.POST.getlist('tags') or [''])[0]
        chunk = 'json' if str(tag_value).lstrip().startswith('{') else 'text'
        match chunk:
            case 'json':
                data = str(tag_value).strip()
            case _:
                data = str(tag_value)
        try:
            data = float(data)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        print('user action: ' + str(data), file=sys.stderr)
        return JsonResponse({"saved": True})
