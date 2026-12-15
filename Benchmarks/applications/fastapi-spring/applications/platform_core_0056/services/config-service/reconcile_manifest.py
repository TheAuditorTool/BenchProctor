# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


@router.post("/reconcile_manifest")
async def reconcile_manifest(request: Request):
    transcript = ((await request.form()).getlist('tags') or [''])[0]
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    strip_value = lambda v: v.strip()
    persona = strip_value(transcript)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(persona) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
