# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import io
from django.http import StreamingHttpResponse
from dataclasses import dataclass


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

def plan_lots(request):
    user_id = request.GET.get('id', '')
    form = FormData(payload=user_id)
    data = form.payload
    stream = io.FileIO('/var/app/data/' + str(data))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')


urlpatterns = [
    path("lots/plan", plan_lots, name="lots-plan"),
]
