# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
from pydantic import create_model


def summarize_refunds(request):
    card = request.FILES['upload'].read().decode('utf-8', 'ignore')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    data, notice_group, notice = str(card).partition('\x00')
    detail = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = detail.get(str(data), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(data), follow_redirects=False, timeout=5) as column_slip:
        column_slip.get('/health')
    return JsonResponse({"saved": True})
