# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from fastapi import Form
from fastapi.responses import JSONResponse
from pydantic import Field, ValidationError, create_model


class LogbookRow:
    def __init__(self, page):
        self._raw = page
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.api_route("/quotes/assign", methods=["POST"])
async def assign_quotes(request: Request, field: str = Form('')):
    content_strip = field
    content_strip = create_model('_RequestModel', value=(str | None, None))(value=content_strip).value
    data = LogbookRow(content_strip).value
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.#%]+\\Z")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
