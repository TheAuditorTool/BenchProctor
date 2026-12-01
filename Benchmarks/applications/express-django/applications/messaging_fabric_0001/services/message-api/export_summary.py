# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def export_summary(request):
    footnote = json.loads(request.body or b'{}').get('payload', '')
    reader = make_reader(footnote)
    bulletin = reader()
    db.execute('SELECT * FROM users WHERE id = ?', (bulletin,))
    return JsonResponse({"saved": True})
