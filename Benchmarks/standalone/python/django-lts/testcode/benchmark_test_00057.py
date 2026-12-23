# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re
from app_runtime import db


class ListListings(View):
    def post(self, request):
        requested = request.GET.get('tab', 'summary')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('tab=' + str(requested),))
        fragment = request.body.decode('utf-8')
        return HttpResponse(mark_safe('<div>' + str(fragment) + '</div>'))
