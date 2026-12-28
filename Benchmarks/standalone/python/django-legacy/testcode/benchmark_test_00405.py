# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL


class RankItineraries(View):
    def post(self, request):
        sample = request.FILES['upload'].read().decode('utf-8', 'ignore')
        data = '{}'.format(sample)
        User.objects.filter(id__in=RawSQL("SELECT id FROM auth_user WHERE username = '" + str(data) + "'", [])).first()
        return JsonResponse({"saved": True})
