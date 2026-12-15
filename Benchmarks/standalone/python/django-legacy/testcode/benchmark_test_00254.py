# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import io
import defusedxml.ElementTree
from pydantic import create_model


def settle_periods(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    if multipart_value:
        data = multipart_value
    else:
        data = ''
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()))
    return JsonResponse({'root': doc.getroot().tag}, status=200)


urlpatterns = [
    path("periods/settle", settle_periods, name="periods-settle"),
]
