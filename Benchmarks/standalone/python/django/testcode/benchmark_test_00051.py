# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from app_runtime import db


class ReviewEnrollments(View):
    def post(self, request):
        remark = request.body.decode('utf-8')
        requested = request.GET.get('scope', 'own')
        if requested == 'all' and request.session.get('role') != 'admin':
            return JsonResponse({'error': 'forbidden'}, status=403)
        request.session['scope'] = requested
        if request.session.get('role') != 'admin':
            return JsonResponse({'error': 'forbidden'}, status=403)
        card_page = [passage.strip() for passage in str(remark).split(',') if passage.strip()]
        db.executemany('DELETE FROM resources WHERE id = ?', [(passage,) for passage in card_page])
        return JsonResponse({'deleted': len(card_page)}, status=200)
