# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def price_projects(request):
    requested = request.GET.get('locale', 'en_US')
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", requested):
        return JsonResponse({'error': 'forbidden'}, status=400)
    clause = (request.POST.getlist('tags') or [''])[0]
    note_card = 'json' if str(clause).lstrip().startswith('{') else 'text'
    match note_card:
        case 'json':
            data = str(clause).strip()
        case _:
            data = str(clause)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True, "locale": requested})
