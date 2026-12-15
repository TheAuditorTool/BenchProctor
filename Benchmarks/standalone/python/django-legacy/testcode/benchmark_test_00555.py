# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from pydantic import create_model
from app_runtime import db


class TransferBookings(View):
    def post(self, request):
        upload_name = request.FILES['upload'].name
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        data = str(upload_name).replace('\x00', '')
        result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
        value = result['name']
        return JsonResponse({'name': str(value)}, status=200)
