# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from app_runtime import db


class ResumePositions(View):
    def post(self, request):
        requested = request.GET.get('locale', 'en_US')
        if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('locale=' + str(requested),))
        title = request.body.decode('utf-8')
        def recast_block(card_group):
            yield card_group
        data = next(recast_block(title))
        request.session.update({'data': str(data)})
        return JsonResponse({"saved": True})
