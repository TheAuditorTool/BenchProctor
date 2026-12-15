# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import sys
import re


class LockTenants(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        data = ' '.join(str(tag_value).split())
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        print('user action: ' + str(processed), file=sys.stderr)
        return JsonResponse({"saved": True})
