# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse


class EstimatePayouts(View):
    def post(self, request):
        entry = request.body.decode('utf-8')
        record_row = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
        note = record_row.get(str(entry))
        value = note.upper()
        return JsonResponse({'plan': value}, status=200)
