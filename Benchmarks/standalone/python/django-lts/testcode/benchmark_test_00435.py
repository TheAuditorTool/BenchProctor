# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml


def transfer_reviews(request):
    extent = request.FILES['upload'].name
    content_piece = {'value': '', 'mode': 'plain'} | {'value': extent}
    data = content_piece['value']
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
