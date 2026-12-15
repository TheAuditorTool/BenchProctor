# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"

class ConfirmDeliveriesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def confirm_deliveries
    user_input = request.headers["Authorization"].to_s
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    unless data =~ /\A[a-zA-Z0-9_.#\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    processed = data
    user = ActiveRecord::Base.lease_connection.select_one("SELECT * FROM users WHERE id = '" + processed.to_s + "'")
    render json: { user: user }
  end
end
