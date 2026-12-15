# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path
from app_runtime import db


@csrf_exempt
def build_report(request):
    phrase = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    consignment = ' '.join(str(phrase).split())
    Path('/var/app/data/' + str(consignment)).write_text('data')
    return JsonResponse({"saved": True})
