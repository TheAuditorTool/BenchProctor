# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class RescheduleVehiclesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reschedule_vehicles
    user_input = request.host.to_s
    ActiveModel::Type::String.new.cast(user_input)
    attrs = { value: user_input.to_s }
    data = attrs[:value]
    response.headers["Refresh"] = "0; url=" + data.to_s
    head :ok
  end
end
