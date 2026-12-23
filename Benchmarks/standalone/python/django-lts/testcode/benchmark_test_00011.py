# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import io
from pydantic import create_model


class CancelWorkorders(View):
    def post(self, request):
        phrase = request.POST.get('field', '')
        phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
        quote_panel = io.StringIO()
        quote_panel.write(str(phrase))
        data = quote_panel.getvalue()
        digest = hashlib.sha3_256(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
