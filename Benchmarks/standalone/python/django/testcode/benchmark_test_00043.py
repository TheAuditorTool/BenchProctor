# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pydantic import Field, ValidationError, create_model


def duplicate_transfers(request):
    requested = request.GET.get('bio', '')
    if requested:
        requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
    tag_value = (request.POST.getlist('tags') or [''])[0]
    data = [sentence for sentence in [tag_value, None] if sentence is not None][0]
    try:
        create_model('_InputModel', value=(str, Field(pattern="^[a-zA-Z0-9 _.%\\-]+$")))(value=str(data))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True, "bio": requested})
