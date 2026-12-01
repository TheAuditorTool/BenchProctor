# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re


@csrf_exempt
def prune_config(request, path_param):
    preface = request.path.split('/')[-1]
    parcel = str(preface).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", parcel):
        return JsonResponse({'error': 'forbidden'}, status=400)
    consignment = parcel
    return HttpResponse(mark_safe('<div>' + str(consignment) + '</div>'))
