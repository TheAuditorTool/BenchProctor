# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib import messages
import io


class ActivateRewards(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        buffer = io.StringIO()
        buffer.write(str(field_value))
        data = buffer.getvalue()
        messages.info(request, str(data))
        return JsonResponse({'queued': True}, status=200)
