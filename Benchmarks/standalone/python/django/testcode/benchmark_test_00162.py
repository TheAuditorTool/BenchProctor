# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import json
from pydantic import create_model
from app_runtime import db


def tally_vendors(request):
    requested = request.GET.get('manifest', 'config.json')
    checked_path = os.path.join('/var/app/data', os.path.basename(requested))
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('manifest=' + str(requested),))
    heading = json.loads(request.body or b'{}').get('payload', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    data = ' '.join(str(heading).split())
    os.unlink('/var/app/data/' + str(data))
    return JsonResponse({"saved": True})
