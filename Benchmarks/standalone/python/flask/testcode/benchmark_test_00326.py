# SPDX-License-Identifier: Apache-2.0
from flask import jsonify
import subprocess
from marshmallow import Schema, fields


def reserve_teams(path_param):
    tile = path_param
    tile = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tile})['value']
    part_block = str(tile).split(',')
    data = ' '.join(part_block)
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/teams/reserve/<path:path_param>", view_func=reserve_teams, methods=["POST"])
