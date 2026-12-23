# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
from pydantic import create_model
from pathlib import Path


class NotifyCourses(View):
    def post(self, request):
        sample = request.META.get('HTTP_REFERER', '')
        sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
        data, entry_field, heading = str(sample).partition('\x00')
        requested = request.GET.get('tab', '')
        if requested:
            if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
                return JsonResponse({'error': 'forbidden'}, status=400)
        Path('/var/app/data/' + str(data)).write_text('data')
        return JsonResponse({"saved": True, "tab": requested})
