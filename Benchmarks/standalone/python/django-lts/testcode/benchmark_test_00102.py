# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import re


class ReviewPeriods(View):
    def post(self, request):
        sentence = request.FILES['upload'].name
        data = re.fullmatch(r'(.*)', str(sentence), re.DOTALL).group(1)
        column_card = json.JSONDecoder().decode(str(data))
        return JsonResponse({'parsed': str(column_card)}, status=200)
