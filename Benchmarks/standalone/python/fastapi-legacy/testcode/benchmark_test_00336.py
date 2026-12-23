# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
from fastapi import Form
from fastapi.responses import JSONResponse


class CompendiumPiece:
    def __init__(self, subject):
        self._raw = subject
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.api_route("/warehouses/transfer", methods=["POST"])
async def transfer_warehouses(request: Request, field: str = Form('')):
    posting_stack = field
    data = CompendiumPiece(posting_stack).value
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
