# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def rotate_policy(request: Request):
    footnote = request.headers.get('referer', '')
    _request_doc = {'value': footnote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    footnote = _request_doc['value']
    reader = make_reader(footnote)
    montage = reader()
    subprocess.Popen(['ls', '-l', '--', montage], stdout=subprocess.PIPE).communicate()[0]
    return {"updated": True}


router.add_api_route("/rotate_policy", rotate_policy, methods=["POST"])
