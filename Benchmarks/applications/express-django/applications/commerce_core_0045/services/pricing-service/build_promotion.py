# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import FileResponse
from pydantic import create_model


@csrf_exempt
def build_promotion(request):
    heading = request.COOKIES.get('session_token', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    pending = list(str(heading).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    backorder = ','.join(collected)
    return FileResponse(open('/var/app/data/' + str(backorder), 'rb'))
