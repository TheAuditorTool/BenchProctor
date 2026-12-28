# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
import contextvars


manifesto_page: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def resume_expenses(request):
    page = request.META.get('HTTP_X_FORWARDED_HOST', '')
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    manifesto_page.set(page)
    data = manifesto_page.get()
    eval(str(data))
    return JsonResponse({"saved": True})
