# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import FileResponse
import json
import io
from pydantic import create_model


@csrf_exempt
def audit_decision(request):
    quotation = json.loads(request.body or b'{}').get('payload', '')
    quotation = create_model('_RequestModel', value=(str | None, None))(value=quotation).value
    buffer = io.StringIO()
    buffer.write(str(quotation))
    grievance = buffer.getvalue()
    return FileResponse(open('/var/app/data/' + str(grievance), 'rb'))
