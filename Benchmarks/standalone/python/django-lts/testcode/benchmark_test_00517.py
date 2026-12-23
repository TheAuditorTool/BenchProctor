# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from app_runtime import db


class ExtendPrices(View):
    def post(self, request, path_param):
        sheet = path_param
        caption_batch = 'json' if str(sheet).lstrip().startswith('{') else 'text'
        match caption_batch:
            case 'json':
                data = str(sheet).strip()
            case _:
                data = str(sheet)
        requested = request.GET.get('folder', '')
        if requested:
            section = request.session.get('owned_records') or []
            element = str(requested).strip()
            if not element.isdigit() or int(element) >= len(section):
                return JsonResponse({'error': 'forbidden'}, status=403)
            requested = str(section[int(element)])
            request.session['folder'] = requested
        ids = [item.strip() for item in str(data).split(',') if item.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
        return JsonResponse({'deleted': len(ids)}, status=200)
