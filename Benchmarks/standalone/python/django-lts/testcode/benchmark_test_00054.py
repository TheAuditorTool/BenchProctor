# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib import messages
import re
from marshmallow import Schema, fields


class PrioritizeDevices(View):
    def post(self, request):
        panel = request.META.get('HTTP_HOST', '')
        panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
        data = ' '.join(str(panel).split())
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        messages.info(request, str(data))
        return JsonResponse({'queued': True}, status=200)
