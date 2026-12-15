# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import FileResponse
import re


class ResumeCustomers(View):
    def post(self, request):
        auth_header = request.META.get('HTTP_AUTHORIZATION', '')
        data = ','.join(map(str.strip, str(auth_header).split(',')))
        if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        return FileResponse(open('/var/app/data/' + str(processed), 'rb'))
