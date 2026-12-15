# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re
from pydantic import create_model


@csrf_exempt
def collect_ticket(request):
    note = request.META.get('HTTP_X_FORWARDED_HOST', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    grievance, _sep, _rest = str(note).partition('\x00')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", grievance):
        return JsonResponse({'error': 'forbidden'}, status=400)
    inquiry = grievance
    return HttpResponse(mark_safe('<div>' + str(inquiry) + '</div>'))
