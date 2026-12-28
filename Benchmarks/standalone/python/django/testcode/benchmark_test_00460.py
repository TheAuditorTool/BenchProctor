# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
import re
from marshmallow import Schema, fields


class ReassignClaims(View):
    def post(self, request):
        posting = (request.POST.getlist('tags') or [''])[0]
        posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
        prepare_strip = lambda paragraph_lot: paragraph_lot.strip()
        data = prepare_strip(posting)
        requested = request.GET.get('tab', 'summary')
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        User.objects.filter(id__in=RawSQL("SELECT id FROM auth_user WHERE username = '" + str(data) + "'", [])).first()
        return JsonResponse({"saved": True, "tab": requested})
