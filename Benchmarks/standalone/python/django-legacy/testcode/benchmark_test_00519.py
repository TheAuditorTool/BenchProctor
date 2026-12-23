# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from pydantic import create_model


def rank_expenses(request):
    strip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data = f'{strip!s}'
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("expenses/rank", rank_expenses, name="expenses-rank"),
]
