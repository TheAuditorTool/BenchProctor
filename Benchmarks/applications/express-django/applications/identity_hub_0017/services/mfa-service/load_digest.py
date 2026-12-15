# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def load_digest(request):
    notice = request.body.decode('utf-8')
    options = {'value': '', 'mode': 'plain'} | {'value': notice}
    persona = options['value']
    os.unlink('/var/app/data/' + str(persona))
    return JsonResponse({"saved": True})
