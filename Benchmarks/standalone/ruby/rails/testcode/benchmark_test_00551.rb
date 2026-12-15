# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ConfirmCustomersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def confirm_customers
    user_input = request.headers["Accept"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "#{user_input}"
    ActiveRecord::Base.with_connection { |conn| conn.execute("SELECT * FROM users WHERE id = '" + data + "'") }
    render json: { status: "ok" }
  end
end
