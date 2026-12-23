# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class AssignRegistrationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_registrations
    user_input = request.headers["Authorization"].to_s
    data = [user_input].pack("H*").force_encoding("UTF-8") rescue user_input
    unless data =~ /^(asc|desc|name|created)$/
      render json: { error: "invalid" }, status: 400
      return
    end
    ActiveRecord::Base.connection.execute("SELECT * FROM users ORDER BY #{data}")
    render json: { status: "ok" }
  end
end
