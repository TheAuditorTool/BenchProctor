# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ReserveShiftsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reserve_shifts
    user_input = request.headers["Origin"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = [user_input, nil].compact.first
    peer_field_value = (request.headers["X-Expanded"] || "no").to_s
    extent = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    portion_batch = Float(data, exception: false).to_s
    session[:data] = portion_batch.to_s
    render json: { status: "ok", expanded: extent }
  end
end
