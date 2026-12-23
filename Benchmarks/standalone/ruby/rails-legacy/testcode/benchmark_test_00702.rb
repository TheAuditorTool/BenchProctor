# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class AssignTenantsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_tenants
    user_input = request.headers["Authorization"].to_s
    segment = []
    user_input.to_s.split(',', -1).each { |block_column| segment << block_column.strip }
    data = segment.join(',')
    note = Integer(data, exception: false).to_s
    User.find_by_sql("SELECT * FROM users WHERE id = '" + note + "'")
    render json: { status: "ok" }
  end
end
