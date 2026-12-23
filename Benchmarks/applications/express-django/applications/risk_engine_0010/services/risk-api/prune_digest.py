# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def prune_digest(request):
    passage = request.FILES['upload'].read().decode('utf-8', 'ignore')
    reader = make_reader(passage)
    verdict = reader()
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(verdict) + "'")
    return JsonResponse({"saved": True})
