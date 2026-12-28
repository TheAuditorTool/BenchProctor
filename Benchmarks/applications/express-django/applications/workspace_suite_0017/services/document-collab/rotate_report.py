# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import pickle
from pydantic import create_model


@csrf_exempt
def rotate_report(request):
    phrase = request.POST.get('field', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    footnote = [item for item in [phrase, None] if item is not None][0]
    pickle.loads(base64.b64decode(footnote))
    return JsonResponse({"saved": True})
