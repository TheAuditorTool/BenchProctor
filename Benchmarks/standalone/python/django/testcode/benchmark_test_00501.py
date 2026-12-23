# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
import re
import base64
from pydantic import create_model


class PlanCarriers(View):
    def post(self, request):
        requested = request.GET.get('locale', 'en_US')
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
        segment = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
        def tidy_group(caption_lot):
            return caption_lot.strip()
        data = tidy_group(segment)
        User.objects.filter(id__in=RawSQL("SELECT id FROM auth_user WHERE username = '" + str(data) + "'", [])).first()
        return JsonResponse({"saved": True, "locale": requested})
