# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from app_runtime import db_conn


def assign_drivers(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    data = upload_text if upload_text else 'default'
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return JsonResponse({"saved": True})
