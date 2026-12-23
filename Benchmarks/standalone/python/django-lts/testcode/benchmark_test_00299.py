# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import io
from pydantic import create_model


class ScheduleQuotes(View):
    def post(self, request):
        caption = request.POST.get('field', '')
        caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
        note_slip = io.StringIO()
        note_slip.write(str(caption))
        data = note_slip.getvalue()
        digest = hashlib.sha1(str(data).encode()).hexdigest()
        return JsonResponse({'digest': str(digest)}, status=200)
