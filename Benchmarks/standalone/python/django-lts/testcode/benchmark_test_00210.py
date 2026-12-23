# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import HttpResponse
import re


class ActivateWarranties(View):
    def post(self, request):
        memo = request.GET.get('id', '')
        if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", memo):
            return JsonResponse({'error': 'forbidden'}, status=400)
        return HttpResponse('name,status\r\n' + str(memo) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
