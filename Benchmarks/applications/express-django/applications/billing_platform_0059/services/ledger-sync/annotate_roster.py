# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pydantic import create_model
from pathlib import Path


@csrf_exempt
def annotate_roster(request):
    wording = request.POST.get('multipart_field', '')
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    kind = 'json' if str(wording).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            remittance = str(wording).strip()
        case _:
            remittance = str(wording)
    Path('/var/app/data/' + str(remittance)).write_text('data')
    return JsonResponse({"saved": True})
