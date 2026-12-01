# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db


@csrf_exempt
def build_window(request):
    quotation = request.COOKIES.get('session_token', '')
    montage = quotation if quotation else 'default'
    db.execute("SELECT * FROM users WHERE id = '" + str(montage) + "'")
    return JsonResponse({"saved": True})
