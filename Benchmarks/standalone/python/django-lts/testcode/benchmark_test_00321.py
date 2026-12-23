# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pydantic import create_model


def prioritize_shifts(request):
    sheet = request.POST.get('multipart_field', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    caption_batch = str(sheet).split(',')
    data = ' '.join(caption_batch)
    os.unlink('/var/app/data/' + str(data))
    return JsonResponse({"saved": True})
