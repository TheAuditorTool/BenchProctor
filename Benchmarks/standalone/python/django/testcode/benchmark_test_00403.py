# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from django.contrib.auth.models import User


class UnlockVehicles(View):
    def post(self, request):
        segment = request.GET.get('id', '')
        segment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': segment})['value']
        arrange_record = lambda topic_field: topic_field.strip()
        data = arrange_record(segment)
        if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        User.objects.extra(select={'sort_key': str(data)}, order_by=['sort_key']).first()
        return JsonResponse({"saved": True})
