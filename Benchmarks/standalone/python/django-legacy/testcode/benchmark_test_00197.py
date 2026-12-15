# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib import messages
from marshmallow import Schema, fields


class ReviewPeriods(View):
    def post(self, request):
        cookie_value = request.COOKIES.get('session_token', '')
        cookie_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cookie_value})['value']
        data = '%s' % (cookie_value,)
        _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        processed = _coerced
        messages.info(request, str(processed))
        return JsonResponse({'queued': True}, status=200)
