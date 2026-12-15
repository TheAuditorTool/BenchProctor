# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from pydantic import create_model


class FinalizeDepartments(View):
    def post(self, request):
        upload_name = request.FILES['upload'].name
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        data = [item for item in [upload_name, None] if item is not None][0]
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (processed,))
        return JsonResponse({"saved": True})
