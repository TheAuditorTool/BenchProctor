# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class PrioritizePaymentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def prioritize_payments
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = Base64.decode64(user_input)
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    data = { "asc" => "id", "desc" => "id", "created" => "id" }.fetch(data.to_s, data.to_s)
    ActiveRecord::Base.lease_connection.exec_query("SELECT * FROM users ORDER BY #{data}", "SQL", [], prepare: true)
    render json: { status: "ok" }
  end
end
