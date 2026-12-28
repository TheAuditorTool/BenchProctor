# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
import re
import json
from pydantic import create_model


def assemble_column(item):
    def combine_group():
        return item.strip()
    return combine_group

def duplicate_payouts(request):
    card_panel = json.loads(request.body or b'{}').get('payload', '')
    card_panel = create_model('_RequestModel', value=(str | None, None))(value=card_panel).value
    slot = assemble_column(card_panel)
    data = slot()
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("payouts/duplicate", duplicate_payouts, name="payouts-duplicate"),
]
