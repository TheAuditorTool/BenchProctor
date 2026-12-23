# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RestorePackagesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_packages
    user_input = request.headers["Authorization"].to_s
    clause = []
    user_input.to_s.split(',', -1).each { |slot_strip| clause << slot_strip.strip }
    data = clause.join(',')
    User.find_by_sql("SELECT * FROM users WHERE id = '" + data + "'")
    render json: { status: "ok" }
  end
end
