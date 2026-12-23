# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


async def track_jobs(request: Request):
    element = (await request.body()).decode('utf-8')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    heading_sheet = []
    for remark in str(element).split(','):
        heading_sheet.append(remark.strip())
    data = ','.join(heading_sheet)
    requested = request.query_params.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        request.session['archived'] = requested
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}


router.add_api_route("/jobs/track", track_jobs, methods=["POST"])
