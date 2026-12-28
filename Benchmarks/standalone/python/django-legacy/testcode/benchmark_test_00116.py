# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib.auth.models import User
from pydantic import create_model
import contextvars


motif_stack: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class NotifyWishlists(View):
    def post(self, request):
        entry = request.FILES['upload'].name
        entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
        motif_stack.set(entry)
        data = motif_stack.get()
        section_item = User.objects.filter(username=str(data)).first()
        if section_item is not None:
            row = section_item.email.lower()
            return JsonResponse({'contact': row}, status=200)
        else:
            return JsonResponse({'error': 'user not found'}, status=404)
        return JsonResponse({"saved": True})
