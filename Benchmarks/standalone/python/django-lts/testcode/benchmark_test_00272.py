# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.core.cache import cache
import re
from marshmallow import Schema, fields


class ExtendCredits(View):
    def post(self, request):
        posting = request.COOKIES.get('session_token', '')
        posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
        data = [phrase_group for phrase_group in [posting, None] if phrase_group is not None][0]
        requested = request.GET.get('expand', 'true')
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        cache.set('active_tenant', str(data), None)
        return JsonResponse({"saved": True, "expand": requested})
