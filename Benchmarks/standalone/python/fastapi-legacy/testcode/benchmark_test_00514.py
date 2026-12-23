# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi import Form
from fastapi.responses import JSONResponse


class LeafletUnit:
    def __init__(self, draft):
        self._raw = draft
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/proposals/summarize")
async def summarize_proposals(request: Request, field: str = Form('')):
    title_stack = field
    data = LeafletUnit(title_stack).value
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
