# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import csv
import base64
from pydantic import create_model


class PinPayouts(View):
    def post(self, request):
        basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([str(basic_user), 'active'])
        return JsonResponse({"saved": True})
