# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re
import base64
from marshmallow import Schema, fields


class CancelAppointments(View):
    def post(self, request):
        fragment = request.COOKIES.get('session_token', '')
        fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
        data = base64.b64decode(fragment).decode('utf-8', 'ignore')
        requested = request.GET.get('tab', '')
        if requested:
            if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", requested):
                return JsonResponse({'error': 'forbidden'}, status=400)
            request.session['tab'] = requested
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))
