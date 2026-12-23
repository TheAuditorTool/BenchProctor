# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


bp = Blueprint("update_itineraries", __name__)


@bp.post("/itineraries/update/<path:path_param>")
def update_itineraries(path_param):
    fragment = path_param
    fragment = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': fragment})['value']
    data, sentence_batch, excerpt = str(fragment).partition('\x00')
    subprocess.run('echo ' + str(data), shell=True)
    return jsonify({"result": "success"})
