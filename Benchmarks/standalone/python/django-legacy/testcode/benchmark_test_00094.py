# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import shutil
import os
from dataclasses import dataclass
from pydantic import create_model


@dataclass
class CompendiumSheet:
    payload: str
    content_type: str = 'text/plain'

def split_promotions(request):
    element = request.META.get('HTTP_USER_AGENT', '')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    tile_lot = CompendiumSheet(payload=element)
    data = tile_lot.payload
    checked_path = os.path.normpath(data)
    shutil.copy('/var/app/data/' + str(checked_path), '/var/app/exports/')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("promotions/split", split_promotions, name="promotions-split"),
]
