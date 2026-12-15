# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def resolve_roster(request):
    summary = request.POST.get('field', '')
    reader = make_reader(summary)
    notice = reader()
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': notice})
    return JsonResponse({"saved": True})
