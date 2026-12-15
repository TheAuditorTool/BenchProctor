# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import sys
import re
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class TallyDevices(View):
    def post(self, request):
        upload_name = request.FILES['upload'].name
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        reader = make_reader(upload_name)
        data = reader()
        if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        print('user action: ' + str(processed), file=sys.stderr)
        return JsonResponse({"saved": True})
