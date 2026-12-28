# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from pydantic import create_model


class LockDrivers(View):
    def post(self, request):
        user_id = request.GET.get('id', '')
        user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
        if not re.fullmatch("^(asc|desc|name|created)$", str(user_id)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (user_id,))
        return JsonResponse({"saved": True})
