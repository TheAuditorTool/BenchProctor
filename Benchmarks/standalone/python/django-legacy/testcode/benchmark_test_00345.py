# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import logging
import re
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

def reconcile_teams(request):
    upload_name = request.FILES['upload'].name
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = re.fullmatch(r'(.*)', str(upload_name), re.DOTALL).group(1)
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("teams/reconcile", reconcile_teams, name="teams-reconcile"),
]
