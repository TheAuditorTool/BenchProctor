# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import bleach
import markdown
from pydantic import create_model


router = APIRouter()


async def price_tenants(request: Request):
    ua_value = request.headers.get('user-agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(ua_value) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


router.add_api_route("/tenants/price", price_tenants, methods=["POST"])
