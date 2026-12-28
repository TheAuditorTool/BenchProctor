# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from markupsafe import Markup
from fastapi.responses import HTMLResponse
import markdown
import bleach
from jinja2 import Environment
from pydantic import create_model


router = APIRouter()


@router.api_route("/audit_checkpoint", methods=["POST"])
async def audit_checkpoint(request: Request):
    notice = ((await request.form()).getlist('tags') or [''])[0]
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    parts = str(notice).split(',')
    disbursement = ' '.join(parts)
    disbursement = bleach.clean(markdown.markdown(disbursement))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    content = Markup('<div>' + str(disbursement) + '</div>')
    return HTMLResponse(Environment(autoescape=True).from_string('<section>{{ content }}</section>').render(content=content))
