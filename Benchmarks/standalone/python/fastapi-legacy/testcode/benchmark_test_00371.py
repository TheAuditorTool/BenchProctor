# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from pydantic import create_model


router = APIRouter()


async def update_patients(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    processed = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(tag_value))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return {"updated": True}


router.add_api_route("/patients/update", update_patients, methods=["POST"])
