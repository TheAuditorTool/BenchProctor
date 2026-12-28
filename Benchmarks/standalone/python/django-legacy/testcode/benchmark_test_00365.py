# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import shutil
import re
from dataclasses import dataclass
from pydantic import create_model


@dataclass
class TabletEntry:
    payload: str
    content_type: str = 'text/plain'

class NotifyReceipts(View):
    def post(self, request):
        outline_sheet = request.META.get('HTTP_USER_AGENT', '')
        outline_sheet = create_model('_RequestModel', value=(str | None, None))(value=outline_sheet).value
        strip_part = TabletEntry(payload=outline_sheet)
        data = strip_part.payload
        if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
        return JsonResponse({"saved": True})
