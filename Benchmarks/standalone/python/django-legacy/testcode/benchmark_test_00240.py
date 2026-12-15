# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib.auth.models import User
from pydantic import create_model


class PlanInstallments(View):
    def post(self, request):
        origin_value = request.META.get('HTTP_ORIGIN', '')
        origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
        match {'value': origin_value}:
            case {'value': data}:
                pass
        user = User.objects.filter(username=str(data)).first()
        contact = getattr(user, 'email', '').lower()
        return JsonResponse({'contact': contact}, status=200)
