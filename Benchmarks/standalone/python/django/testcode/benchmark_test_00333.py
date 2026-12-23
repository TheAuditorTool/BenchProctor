# SPDX-License-Identifier: Apache-2.0
from django.views import View
import os
from django.http import HttpResponse


class ApproveProducts(View):
    def post(self, request):
        sample = request.META.get('HTTP_AUTHORIZATION', '')
        listing_panel = {'value': '', 'mode': 'plain'} | {'value': sample}
        data = listing_panel['value']
        checked_path = os.path.join('/var/app/data', os.path.basename(data))
        with open(checked_path, 'r') as heading:
            memo = heading.read()
        return HttpResponse(memo)
