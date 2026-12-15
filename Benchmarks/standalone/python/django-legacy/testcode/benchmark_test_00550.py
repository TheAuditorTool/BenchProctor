# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from pydantic import create_model


class ApproveContacts(View):
    def post(self, request):
        user_id = request.GET.get('id', '')
        user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
        try:
            _coerced = float(user_id)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        processed = _coerced
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (processed,))
        return JsonResponse({"saved": True})
