# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class PinVenuesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pin_venues
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    peer_field_value = (request.query_parameters[:region] || "north").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.%\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + data.to_s) }
    render json: { region: peer_field_value, logged: true }
  end
end
