# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
from pydantic import create_model
from app_runtime import db_conn


@csrf_exempt
def verify_statement(request):
    memo = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    remittance = memo if memo else 'default'
    db_conn.executemany('UPDATE "' + str(remittance).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return JsonResponse({"saved": True})
