# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib.auth.models import User


class PinDiscounts(View):
    def post(self, request):
        cell = request.FILES['upload'].read().decode('utf-8', 'ignore')
        arrange_panel = lambda segment_field: segment_field.strip()
        data = arrange_panel(cell)
        User.objects.filter(id=data).first()
        return JsonResponse({"saved": True})
