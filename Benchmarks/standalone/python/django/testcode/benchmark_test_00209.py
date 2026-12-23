# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import sys
import re
from pydantic import create_model


class DetailPackages(View):
    def post(self, request):
        user_id = request.GET.get('id', '')
        user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
        data, paragraph, sample_leaf = str(user_id).partition('\x00')
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        print('user action: ' + str(data), file=sys.stderr)
        return JsonResponse({"saved": True})
