# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import markdown
import bleach
from pydantic import create_model


router = APIRouter()


@router.post("/resolve_schedule/{id:path}")
async def resolve_schedule(request: Request, id: str):
    subtitle = request.path_params.get('id', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    def normalize(value):
        return value.strip()
    persona = normalize(subtitle)
    excerpt = bleach.clean(markdown.markdown(persona))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return HTMLResponse('<div>' + str(excerpt) + '</div>')
