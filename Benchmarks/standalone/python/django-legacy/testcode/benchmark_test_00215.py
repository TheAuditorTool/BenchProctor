# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
from pydantic import create_model
import contextvars


theme_lot: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def extend_prescriptions(request):
    phrase = request.FILES['upload'].name
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    theme_lot.set(phrase)
    data = theme_lot.get()
    section_lot = User.objects.filter(username=str(data)).first()
    note = section_lot.email.lower()
    return JsonResponse({'contact': note}, status=200)
