# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import csv
import re
from pydantic import create_model


class ReopenItineraries(View):
    def post(self, request):
        panel = (request.POST.getlist('tags') or [''])[0]
        panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
        if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", panel):
            return JsonResponse({'error': 'forbidden'}, status=400)
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([str(panel), 'active'])
        return JsonResponse({"saved": True})
