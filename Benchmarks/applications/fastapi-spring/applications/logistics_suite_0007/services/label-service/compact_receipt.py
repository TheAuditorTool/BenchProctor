# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import bleach
import markdown


router = APIRouter()


@router.api_route("/compact_receipt", methods=["POST"])
async def compact_receipt(request: Request):
    footnote = request.cookies.get('session_token', '')
    consignment = bytes.fromhex(footnote).decode('utf-8', 'ignore')
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(consignment) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
