# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import html
from pydantic import create_model


router = APIRouter()


@router.api_route("/normalize_wallet", methods=["POST"])
async def normalize_wallet(request: Request):
    transcript = (await request.body()).decode('utf-8')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    disbursement = '%s' % str(transcript)
    disbursement = html.escape(disbursement)
    fragment = lxml.html.fragment_fromstring('<div>' + str(disbursement) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
