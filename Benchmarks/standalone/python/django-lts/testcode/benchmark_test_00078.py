# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.shortcuts import redirect
from pydantic import create_model


class ArchiveRatings(View):
    def post(self, request):
        origin_value = request.META.get('HTTP_ORIGIN', '')
        origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
        data = str(origin_value).replace('\x00', '')
        return redirect(str(data))
