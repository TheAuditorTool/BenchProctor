# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import logging


logging.basicConfig(level=logging.INFO)

def reassign_contacts(request):
    multipart_value = request.POST.get('multipart_field', '')
    data = ' '.join(str(multipart_value).split())
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("contacts/reassign", reassign_contacts, name="contacts-reassign"),
]
