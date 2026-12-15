# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def summarize_ledger(request):
    with open('/tmp/data', 'r') as fh:
        footnote = fh.read()
    reader = make_reader(footnote)
    remittance = reader()
    with connection.cursor() as cursor:
        cursor.executescript('SELECT * FROM "' + str(remittance).replace('"', '""') + '"')
    return JsonResponse({"saved": True})
