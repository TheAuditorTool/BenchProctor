# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml


def confirm_fleets(request):
    upload_name = request.FILES['upload'].name
    data = '{}'.format(upload_name)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
