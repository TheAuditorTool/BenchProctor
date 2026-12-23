# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from django.contrib.auth.models import User


class RankJobs(View):
    def post(self, request):
        requested = request.GET.get('channel', 'stable')
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        slot = request.FILES['upload'].name
        slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
        data = ' '.join(str(slot).split())
        User.objects.filter(id=data).first()
        return JsonResponse({"saved": True, "channel": requested})
