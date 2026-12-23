# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model


def confirm_forecasts(request):
    outline = request.FILES['upload'].name
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    data = '%s' % str(outline)
    column_sheet = json.loads(str(data))
    if column_sheet is not None:
        panel = column_sheet.get('plan', 'basic')
        return JsonResponse({'plan': str(panel)}, status=200)
    else:
        return JsonResponse({'error': 'no settings'}, status=400)
    return JsonResponse({"saved": True})
