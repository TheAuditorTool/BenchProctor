# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib.auth.models import User
from django.db.models.expressions import RawSQL
from pydantic import create_model


class ReviewOrders(View):
    def post(self, request):
        posting = request.META.get('HTTP_ACCEPT', '')
        posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
        data = '%s' % (posting,)
        User.objects.filter(id__in=RawSQL("SELECT id FROM auth_user WHERE username = '" + str(data) + "'", [])).first()
        return JsonResponse({"saved": True})
