# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import FileResponse
import os
from pydantic import create_model


def suspend_dispatches(request, path_param):
    cell = path_param
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data = cell if cell else 'default'
    memo_card = os.path.normpath(data)
    return FileResponse(open('/var/app/data/' + str(memo_card), 'rb'))


urlpatterns = [
    path("dispatches/suspend/<path:path_param>", suspend_dispatches, name="dispatches-suspend"),
]
