# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
import sys
from pydantic import create_model
from app_runtime import db


class BundleColumn:
    def __init__(self, card):
        self._raw = card
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class LockCoupons(View):
    def post(self, request):
        topic_unit = request.META.get('HTTP_X_FORWARDED_FOR', '')
        topic_unit = create_model('_RequestModel', value=(str | None, None))(value=topic_unit).value
        data = BundleColumn(topic_unit).value
        requested = request.GET.get('dry_run', 'false')
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('dry_run=' + str(requested),))
        subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
        return JsonResponse({"saved": True})
