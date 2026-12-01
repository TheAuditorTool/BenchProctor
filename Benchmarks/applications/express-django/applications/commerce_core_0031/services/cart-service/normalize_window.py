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
def normalize_window(request):
    remark = db.fetch_one('SELECT text FROM comments LIMIT 1')
    reader = make_reader(remark)
    voucher = reader()
    parsed = json.loads(voucher)
    return JsonResponse({'parsed': str(parsed)}, status=200)
