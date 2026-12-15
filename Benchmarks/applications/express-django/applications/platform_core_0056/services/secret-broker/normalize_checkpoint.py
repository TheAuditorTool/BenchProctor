# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def normalize_checkpoint(request):
    transcript = request.FILES['upload'].read().decode('utf-8', 'ignore')
    reader = make_reader(transcript)
    persona = reader()
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': persona})
    return JsonResponse({"saved": True})
