# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


async def enrich_manifest(request: Request):
    excerpt = request.headers.get('x-custom-header', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    dossier = bytes.fromhex(excerpt).decode('utf-8', 'ignore')
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', dossier)
    return {"updated": True}


router.add_api_route("/enrich_manifest", enrich_manifest, methods=["POST"])
