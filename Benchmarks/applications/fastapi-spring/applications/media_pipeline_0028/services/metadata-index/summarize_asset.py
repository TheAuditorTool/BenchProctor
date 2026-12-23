# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.api_route("/summarize_asset/{id:path}", methods=["POST"])
async def summarize_asset(request: Request, id: str):
    citation = request.path_params.get('id', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    reader = make_reader(citation)
    rendition = reader()
    subprocess.Popen(['ls', '-l', '--', rendition], stdout=subprocess.PIPE).communicate()[0]
    return {"updated": True}
