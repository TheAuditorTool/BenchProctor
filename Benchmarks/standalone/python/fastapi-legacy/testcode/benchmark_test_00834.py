# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import functools
import jsonschema


router = APIRouter()


@router.post("/tasks/summarize")
async def summarize_tasks(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    assemble = functools.partial(''.join, [str(tag_value)])
    data = assemble()
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True}
