# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import sys
import re
from pydantic import create_model
from app_runtime import db


class LeafletCard:
    def __init__(self, draft):
        self._raw = draft
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def publish_shifts(request):
    field_strip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    field_strip = create_model('_RequestModel', value=(str | None, None))(value=field_strip).value
    data = LeafletCard(field_strip).value
    requested = request.GET.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('dry_run=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return JsonResponse({"saved": True})
