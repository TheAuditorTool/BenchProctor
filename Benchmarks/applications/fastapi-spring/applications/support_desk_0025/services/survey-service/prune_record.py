# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import bleach
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def prune_record(request: Request):
    heading = ((await request.form()).getlist('tags') or [''])[0]
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    reader = make_reader(heading)
    grievance = reader()
    grievance = bleach.clean(grievance)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    return HTMLResponse('<div>' + str(grievance) + '</div>')


router.post("/prune_record")(prune_record)
