# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import FileResponse
import os
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def summarize_receipt(request, path_param):
    snippet = request.path.split('/')[-1]
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    reader = make_reader(snippet)
    inquiry = reader()
    grievance = os.path.join('/var/app/data', os.path.basename(inquiry))
    return FileResponse(open(grievance, 'rb'))
