# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pydantic import create_model
from pathlib import Path


def prioritize_rentals(request):
    caption = request.META.get('HTTP_REFERER', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    data, text_sheet, memo = str(caption).partition('\x00')
    requested = request.GET.get('tab', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
            return JsonResponse({'error': 'forbidden'}, status=400)
    detail = {'config.json', 'index.html', 'readme.md'}
    if data not in detail:
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = '/var/app/data/' + data
    Path(checked_path).write_text('data')
    return JsonResponse({"saved": True, "tab": requested})
