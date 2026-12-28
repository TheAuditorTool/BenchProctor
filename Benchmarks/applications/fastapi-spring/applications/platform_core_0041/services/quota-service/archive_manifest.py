# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from pathlib import Path


router = APIRouter()


async def archive_manifest(request: Request):
    passage = ((await request.form()).getlist('tags') or [''])[0]
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    Path('/var/app/data/' + str(passage)).write_text('data')
    return {"updated": True}


router.add_api_route("/archive_manifest", archive_manifest, methods=["POST"])
