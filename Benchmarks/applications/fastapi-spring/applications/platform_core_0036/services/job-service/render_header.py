# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


async def render_header(request: Request):
    blurb = request.headers.get('x-forwarded-host', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    handshake = '%s' % str(blurb)
    subprocess.Popen(['ls', '-l', '--', handshake], stdout=subprocess.PIPE).communicate()[0]
    return {"updated": True}


router.add_api_route("/render_header", render_header, methods=["POST"])
