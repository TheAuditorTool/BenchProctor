# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from fastapi import Form
from pydantic import create_model


class GazetteItem:
    def __init__(self, passage):
        self._raw = passage
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.api_route("/stores/unlock", methods=["POST"])
async def unlock_stores(request: Request, field: str = Form('')):
    notice_unit = field
    notice_unit = create_model('_RequestModel', value=(str | None, None))(value=notice_unit).value
    data = GazetteItem(notice_unit).value
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
